import { test, expect } from "@playwright/test";
import adminCredentials from "../test-data/credentials.json";
import { faker } from "@faker-js/faker";
import { getPOSTAPIRequestBody } from "../utils/helpers/get-req-body";

test.describe.serial("API Tests", () => {
  let token: string = "";
  test("Get Auth token", async ({ request }) => {
    const getToken = await request.post("/auth", { data: adminCredentials });

    const getTokenResponse = await getToken.json();

    token = getTokenResponse.token;

    console.log(token);
  });

  test("Create a booking using dynamic data", async ({ request }) => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const totalPrice = faker.number.int({ min: 1000, max: 10000 });
    // Updating POST API request body
    const payload = await getPOSTAPIRequestBody(
      firstName,
      lastName,
      totalPrice,
      true,
      "Breakfast",
      "2025-05-15",
      "2025-06-17"
    );
    const createBooking = await request.post("/booking", {
      data: payload,
    });

    const postApiReponse = await createBooking.json();

    const fName = postApiReponse.booking.firstname;
    const lName = postApiReponse.booking.lastname;

    const bookingId = postApiReponse.bookingid;
    const reqParams = {
      firstname: fName,
      lastname: lName,
    };
    const getBookingIds = await request.get("/booking", {
      params: reqParams,
    });

    console.log(await getBookingIds.json());

    const getBooking = await request.get(`/booking/${bookingId}`);

    const getBookingJsonResponse = await getBooking.json();

    console.log(getBookingJsonResponse);
    const updatedPayload = await getPOSTAPIRequestBody(
      firstName,
      lastName,
      totalPrice,
      false,
      "Dinner",
      "2025-05-15",
      "2025-06-17"
    );

    console.log(totalPrice);
    console.log(token);

    const apiHeaders = {
      Cookie: `token=${token}`,
      "Content-Type": "application/json",
    };
    const updateBooking = await request.put(`/booking/${bookingId}`, {
      data: updatedPayload,
      headers: apiHeaders,
    });

    const updatedBookingResponse = await updateBooking.json();

    console.log(updatedBookingResponse);

    const updatePartialBooking = await request.patch(`/booking/${bookingId}`, {
      data: {
        firstname: "Sumon",
      },

      headers: apiHeaders,
    });

    const partialUpdateResponse = await updatePartialBooking.json();

    console.log(partialUpdateResponse);

    const deleteBooking = await request.delete(`/booking/${bookingId}`, {
      headers: apiHeaders,
    });
   // const deleteResponse = await deleteBooking.json();

    expect(deleteBooking.status()).toBe(201);
  });
});
