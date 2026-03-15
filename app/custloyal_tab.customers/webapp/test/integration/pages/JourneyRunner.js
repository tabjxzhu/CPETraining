sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"custloyaltab/customers/test/integration/pages/CustomersList",
	"custloyaltab/customers/test/integration/pages/CustomersObjectPage"
], function (JourneyRunner, CustomersList, CustomersObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('custloyaltab/customers') + '/test/flpSandbox.html#custloyaltabcustomers-tile',
        pages: {
			onTheCustomersList: CustomersList,
			onTheCustomersObjectPage: CustomersObjectPage
        },
        async: true
    });

    return runner;
});

