
export const bookingSchema ={
    type : "object",
    required:["bookingid", "booking"],
    properties:{
        bookingid:{type : "number"},
        booking:{
            type: "object",
            required:["firstname", "lastname", "totalprice", "depositpaid", "bookingdates", "additionalneeds"],
            properties:{
                firstname: {type : "string"},
                lastname: {type: "string"},
                totalprice: {type : "number"},
                depositpaid: {type : "boolean"},
                bookingdates:{
                    type : "object",
                    required:["checkin", "checkout"],
                    properties:{
                        checkin: {type : "string"},
                        checkout: { type : "date"},
                    }
                },
                additionalneeds: {type : "string"}

            }
        }

    }
}


export const responseSchema = {
  type: "object",
  required: ["status", "user", "roles"],

  properties: {
    status: { type: "string" },

    user: {
      type: "object",
      required: ["id", "name", "profile", "accounts"],
      properties: {
        id: { type: "number" },
        name: { type: "string" },

        profile: {
          type: "object",
          required: ["age", "address"],
          properties: {
            age: { type: "number" },

            address: {
              type: "object",
              required: ["street", "city"],
              properties: {
                street: { type: "string" },
                city: { type: "string" }
              }
            }
          }
        },

        accounts: {
          type: "array",
          items: {
            type: "object",
            required: ["type", "balance", "transactions"],
            properties: {
              type: { type: "string" },
              balance: { type: "number" },

              transactions: {
                type: "array",
                items: {
                  type: "object",
                  required: ["id", "amount", "type"],
                  properties: {
                    id: { type: "number" },
                    amount: { type: "number" },
                    type: { type: "string" }
                  }
                }
              }
            }
          }
        }
      }
    },

    roles: {
      type: "array",
      items: { type: "string" }
    }
  }
};
