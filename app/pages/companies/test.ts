import { test, equal } from "@elements/app";
import { companyRows, openValue } from "./template";
import { Company } from "#app/shared/services/companies";
import { Contact } from "#app/shared/services/contacts";
import { Deal } from "#app/shared/services/deals";

function deal(companyId: string | null, stage: Deal["stage"], value: number): Deal {
  return {
    id: crypto.randomUUID(), name: "d", companyId, value, stage, closeOn: null,
    ownerId: null, wonAt: null, createdAt: new Date(), companyName: null, ownerName: null,
  };
}

test("companies page", () => {
  let acme: Company = { id: "co1", name: "Acme", domain: "acme.example", industry: "Tools", createdAt: new Date() };
  let ada = { id: "p1", companyId: "co1" } as Contact;
  let deals = [deal("co1", "lead", 10), deal("co1", "won", 50), deal("co2", "lead", 7)];

  test("open value counts only the company's open deals", () => {
    equal(openValue(deals, "co1"), 10);
  });

  test("each row carries its contact and deal counts", () => {
    let [row] = companyRows([acme], [ada], deals);

    equal([row.contactCount, row.dealCount, row.openValue], [1, 2, 10]);
  });
});
