sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"custloyaltab/redemptions/test/integration/pages/RedemptionsList",
	"custloyaltab/redemptions/test/integration/pages/RedemptionsObjectPage"
], function (JourneyRunner, RedemptionsList, RedemptionsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('custloyaltab/redemptions') + '/test/flpSandbox.html#custloyaltabredemptions-tile',
        pages: {
			onTheRedemptionsList: RedemptionsList,
			onTheRedemptionsObjectPage: RedemptionsObjectPage
        },
        async: true
    });

    return runner;
});

