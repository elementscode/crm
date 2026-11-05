import { test, equal } from "@elements/app";
import { contactColumns, emptyContactForm } from "./template";
import { Contact } from "#app/shared/services/contacts";

test("contacts page", () => {
  let ada: Contact = {
    id: "1", name: "Ada Lovelace", email: "ada@analytical.example", phone: "+44 20 5555", companyId: "co1",
    ownerId: null, notes: "", createdAt: new Date(), companyName: "Analytical Engines", ownerName: null,
  };

  let columns = contactColumns([{ id: "co1", name: "Analytical Engines" }]);
  let byId = (id: string) => columns.find((c) => (c.id ?? c.key) === id)!;

  test("names and companies link to their pages", () => {
    equal(byId("name").cell!(ada, ada.name), { text: "Ada Lovelace", href: "/contacts/1" });
    equal(byId("company").cell!(ada, ada.companyName), { text: "Analytical Engines", href: "/companies/co1" });
  });

  test("the company column filters by every company, and an unowned contact reads as unassigned", () => {
    equal(byId("company").facet, "select");
    equal(byId("company").options, [{ value: "Analytical Engines" }]);
    equal(byId("owner").value!(ada), "Unassigned");
  });

  test("a new contact form opens for its company", () => {
    let form = emptyContactForm("me", "co1", true);

    equal([form.ownerId, form.companyId, form.open], ["me", "co1", true]);
  });
});
