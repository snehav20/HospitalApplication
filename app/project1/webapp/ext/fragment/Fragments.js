sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function(Controller, MessageToast) {
    "use strict";

    return {

        onPress: function() {
            
            var patient = {
                Patientid: this.byId("patientId").getValue(),
                Patientname: this.byId("patientName").getValue(),
                Patientno: this.byId("patientNo").getValue(),
                PaymentStatus: this.byId("paymentStatus").getValue(),
                PatientAge: this.byId("patientAge").getValue()
            };
            console.log("Patient Details:", patient);
            MessageToast.show("Patient data logged in console!");
        }
    }
    });
