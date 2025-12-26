sap.ui.define([
    "sap/m/MessageBox"
], function(MessageBox) {
    'use strict';

    return {
        /**
         * Generated event handler.
         *
         * @param oContext the context of the page on which the event was fired. `undefined` for list report page.
         * @param aSelectedContexts the selected contexts of the table rows.
         */
        totalBackend: async function (oContext, aSelectedContexts) {
            // MessageToast.show("Custom handler invoked.");
            debugger;
            var url = window.location.href;
            console.log(url);
            const id = url.match(/Patientid=([^,)+]+)/)[1];
 
            console.log(id);
            let oModel = sap.ui.core.Element.getElementById("project1::PatientObjectPage--fe::ObjectPageDynamicHeaderTitle-_actionsToolbar").getModel();
            let oFunc = oModel.bindContext(`/totalBackend(...)`);
            oFunc.setParameter("Patientid", id)
            await oFunc.execute();
            const res = oFunc.getBoundContext().getObject();
            const totalAmount = res.Totalfees;
            console.log(totalAmount);
            MessageBox.success("TotalAmount is "+totalAmount);

     }
     };
});
