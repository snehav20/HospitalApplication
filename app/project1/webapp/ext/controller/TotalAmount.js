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
        amount: function(oContext, aSelectedContexts) {
            debugger
             
             var Appiontment = sap.ui.core.Element.getElementById("project1::PatientObjectPage--fe::table::PatienttoAppointmet::LineItem::Appointment-innerTable")
             .getItems();
              
             let sum=0;
            for(let a of Appiontment){
                let value = a.getBindingContext().getObject();
                sum+=value.Totalfees;
             }
             MessageBox.alert('TotalFees is' +sum)
        }
    };
    
});
