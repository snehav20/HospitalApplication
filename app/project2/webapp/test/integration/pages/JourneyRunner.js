sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project2/test/integration/pages/PatientList",
	"project2/test/integration/pages/PatientObjectPage"
], function (JourneyRunner, PatientList, PatientObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project2') + '/test/flp.html#app-preview',
        pages: {
			onThePatientList: PatientList,
			onThePatientObjectPage: PatientObjectPage
        },
        async: true
    });

    return runner;
});

