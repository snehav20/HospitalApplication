sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project1/test/integration/pages/PatientList",
	"project1/test/integration/pages/PatientObjectPage"
], function (JourneyRunner, PatientList, PatientObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project1') + '/test/flp.html#app-preview',
        pages: {
			onThePatientList: PatientList,
			onThePatientObjectPage: PatientObjectPage
        },
        async: true
    });

    return runner;
});

