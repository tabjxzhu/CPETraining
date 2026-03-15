sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheCustomersList.iSeeThisPage();
            Then.onTheCustomersList.onFilterBar().iCheckFilterField("Customer Number");
            Then.onTheCustomersList.onTable().iCheckColumns(6, {"name":{"header":"Name"},"email":{"header":"Email"},"customerNumber":{"header":"Customer Number"},"totalPurchaseValue":{"header":"Total Purchase Value"},"totalRewardPoints":{"header":"Total Reward Points"},"totalRedeemedRewardPoints":{"header":"Total Redeemed Reward Points"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheCustomersList.onFilterBar().iExecuteSearch();
            
            Then.onTheCustomersList.onTable().iCheckRows();

            When.onTheCustomersList.onTable().iPressRow(0);
            Then.onTheCustomersObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});