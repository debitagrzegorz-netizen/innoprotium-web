describe("InnoProtium home page", () => {
  it("loads the hero and Rawicz location details", () => {
    cy.visit("/");

    cy.contains("Innovative High-Pressure Electrolyzer Design for the Green Hydrogen Future").should(
      "be.visible",
    );

    cy.contains("About the Company").scrollIntoView().should("be.visible");
    cy.contains(
      "InnoProtium P.S.A. is headquartered in Rawicz, Poland, where we conduct our core R&D and prototype development for high-pressure electrolyzer technology.",
    ).should("exist");

    cy.contains("Contact").scrollIntoView().should("be.visible");
    cy.contains("Rawicz, Poland").should("exist");

    cy.get("footer").scrollIntoView();
    cy.get("footer").contains("Rawicz, Poland | InnoProtium P.S.A.").should("be.visible");
  });
});
