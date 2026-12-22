<!-- # How the Database Works?

<Users: 
We can create users with required details. We can create 3 differnt types of users. CLIENT - a normal users that buys ticket ADMIN - a root user that has full power of controlling the system, ORGANIZER - a user responsible for listing events.
To create these different types of users we user 'RoleEnum' where we can select the correct type of user.
The ADMIN user is limited to one and only.
We can create others as much as.
We can also choose to enable and disable our accounts.
We cannot permanently delete account. Just soft delete of enable and disable.
When we disable our account???
We have 'RefreshToken' that is generated when we login. On Each login a refresh token is generated that will reference user respective user Id.
When user logsout we delete the refresh token.
>

<Admin
An Admin is root user mean he/she has most power to control the system.
Can disable a user account, can change a users password or set to default, can shut down the system and such more...
An admin will be also responsible to post the venues and seat of venues.
>

<Organizer
An Organizer is the one who will host events in the app.
An organizer will make  contract with the respective venue owner by contacting to the owner with the email and number listed in venue.
When an venue is reserved with any event on x time, any other organizer cannot try to book the venue 3 hr before and after the event. The pre and post time is calculated on the frontend.
>

<How the client will book seat?
When an event is schdeduled for x time, immediately after that schedulSeat record is made , these consist of all the seats of event conducted on x time, we can see all the avaiable and booked seats upfront. This record of x event will also consist of bookingId that are null initially.
Lets suppose user selects a seat A1, A2 and A3 and clicks continue. A 5min timer is started on the Redis for that x seat by x user which is kept as held status.
In this 5 min time period user is supposed to fill all the required details and pay and. Ok suppose user selected thoste 3 seats and clicked continue, immediately after that redis is initiated and user fills detail here and clicks pay when the pay is clicked payment record is made keeping status pending and 'PaymentSeat' record is made for each seat that will contain the schdeuledSeatId: It is the actual seat of that x timed event, paymentId: the payment instance, and price: price of that seat. Its main purpose is to keep the record?(I am confused here, what exactly the records and why?) and once more the redis timer is checked,
And in this check of redis if the timer is still on payment happens.
And if the payment succeeds athen the payment record is set to SUCCESS.
Immediatly the booking record is made with the paymentId, totalAmount, userId, status is Booked.
Also those empty bookingId field made in the scheduleSeat will be updated and the bookingId is added there. And those seats will be updated to Booked.
If the client click pay and while paying the timer goes out extra 2 min is added on the timer so that payment succeds completely.
>

<If the client selects a seat and clicks, gets redirected to the details confirmation and payment step, ok the timer will start in redis but in this time if the client doesn't does details cofirmation and does click pay, the payment record will not be made results in the 'PaymentSeat' not being made. If hte user abandons at this detail confirmation step the redis timer will keep going. And thos seats will be kept as held for that timeperiod.>

<If the user clicks pay, payment record is amde with status pending, therfore 'PaymentSeat' record is also made for those seat/seats, if the user doesnt pays in that timer period of the redis timer for that time period the seat is set to held and cant be booked, and the payment record is set to  failed, but since payment try was done those paymentseat records are made as we know> -->


# How the System Works

## 1. Users

There are three types of users, chosen through `RoleEnum`:

- **CLIENT:** a normal user who buys tickets.
- **ORGANIZER:** a user who lists and hosts events.
- **ADMIN:** the root user who controls the system. There is only one admin. It is created by a seed script, the register endpoint never accepts a role, and the database enforces it with a unique rule.

**Accounts are never deleted,** only enabled or disabled (`status`). A disabled user:
- cannot log in, and their refresh tokens are deleted so existing sessions end,
- keeps all of their bookings and payments,
- keeps their email reserved, so nobody else can register with it.

**Refresh tokens:** a `RefreshToken` is created on every login and references the user's id. The token is stored hashed. Logging out deletes it.

## 2. Admin

- Disables or enables user accounts.
- Triggers a password reset for a user.
- Creates venues and their seats. A venue also stores its owner's name, email and phone, so organizers can contact the owner.

## 3. Organizer

An organizer hosts events. They contact the venue owner outside the app, using the contact details on the Venue. Then they create an Event, add an EventSchedule (date, time, and one price per section), and publish it.

**Venue gap rule:** a venue needs 3 hours before and after a show for setup and cleaning. A schedule cannot be published if another published schedule at the same venue starts or ends within 3 hours of it. The backend enforces this when the schedule is created and again at publish. The frontend may grey out blocked times, but that is only a courtesy.

## 4. Publishing a schedule

A schedule starts as **DRAFTED**, where everything can be edited. **Publishing** it (DRAFTED to PUBLISHED):
- creates one `ScheduleSeat` per seat of the venue,
- gives each one the price of its section, taken from the schedule's silver, gold and platinum price fields,
- sets every `status` to AVAILABLE and leaves `bookingId` empty.

Once published, a schedule cannot go back to DRAFTED. Venue, times and prices are locked.

## 5. How a client books seats

1. **Seat map.** The client sees every seat of the schedule. A seat shows as unavailable if its `ScheduleSeat` is BOOKED, or if Redis currently holds it.
2. **Select.** The client taps A1, A2 and A3. This stays on their screen and nothing is saved.
3. **Continue.** The server tries to hold all three seats in Redis with a 5-minute timer. If any seat was just taken, the whole attempt fails and the client picks again. The `ScheduleSeat` rows do not change, because the hold lives only in Redis.
4. **Details and payment page.** The client fills in details within the 5 minutes.
5. **Pay.** The server checks that the Redis hold is still active and still belongs to this client. If it has ended, the client goes back to the seat map. If it is active, the server extends it by 2 minutes so the payment can finish, then creates:
   - one `Payment` (status PENDING), and
   - one `PaymentSeat` for each seat, holding `scheduleSeatId`, `paymentId` and that seat's `price`.
6. **Payment succeeds.** In one transaction:
   - the Payment becomes SUCCESS,
   - a `Booking` is created with `paymentId`, `totalAmount` and `userId`,
   - the paid ScheduleSeat rows get that `bookingId` and become BOOKED.

**What PaymentSeat is for:** the Payment only stores the total ("paid 8000"). PaymentSeat is the itemized list ("A1: 5000, A2: 3000"). When the payment result comes back, it tells the system which seats to book or release, and it keeps a history when one seat has several payment attempts.

## 6. When things go wrong

- **The client leaves before clicking Pay.** No Payment or PaymentSeat exists. The Redis hold runs out and the seats are free again.
- **The client clicks Pay but the payment fails.** The Payment becomes FAILED. The seats stay held until the timer ends, and a retry creates a new Payment and new PaymentSeat rows. The old rows stay as history.
- **The client clicks Pay and never finishes.** The hold ends, and a Payment that is still PENDING after that is treated as FAILED the next time it is read. No background job is needed.
- **A payment succeeds after the hold already ended** and the seat was taken by someone else: the booking is not created, and the payment is marked for refund.