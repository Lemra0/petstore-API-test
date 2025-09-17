const request = require("supertest");

const api = request("https://petstore.swagger.io/v2");

describe("Petstore API tests", () => {
  let petId;

  
  test("Create a new pet", async () => {
    const response = await api.post("/pet").send({
      id: 12345,
      name: "Pet",
      status: "available",
    });
    expect(response.status).toBe(200);
    expect(response.body.name).toBe("Pet");
    petId = response.body.id;
  });

  
  test("Get created pet by ID", async () => {
    const response = await api.get(`/pet/${petId}`);
    expect(response.status).toBe(200);
    expect(response.body.id).toBe(petId);
  });

  
  test("Update pet name", async () => {
    const response = await api.put("/pet").send({
      id: petId,
      name: "UpdatedPet",
      status: "available",
    });
    expect(response.status).toBe(200);
    expect(response.body.name).toBe("UpdatedPet");
  });

  
  test("Get pet with invalid ID", async () => {
    const response = await api.get("/pet/999999999");
    expect(response.status).toBe(404);
  });

 
  test("Delete pet", async () => {
    const response = await api.delete(`/pet/${petId}`);
    expect(response.status).toBe(200);
  });
});
