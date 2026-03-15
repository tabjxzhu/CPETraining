sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"custloyaltab/purchases/test/integration/pages/PurchasesList",
	"custloyaltab/purchases/test/integration/pages/PurchasesObjectPage"
], function (JourneyRunner, PurchasesList, PurchasesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('custloyaltab/purchases') + '/test/flpSandbox.html#custloyaltabpurchases-tile',
        pages: {
			onThePurchasesList: PurchasesList,
			onThePurchasesObjectPage: PurchasesObjectPage
        },
        async: true
    });

    return runner;
});

