sap.ui.define([
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/Input",
    "sap/m/Label",
    "sap/m/VBox",
    "sap/m/HBox",
    "sap/m/MessageToast"
], function (Dialog, Button, Input, Label, VBox, HBox, MessageToast) {
    "use strict";

    return {

        custom: function () {
            debugger;

            // INPUT FIELDS (NO ID)
            var oName = new Input({ width: "200px" });
            var oPhone = new Input({ width: "200px", maxLength: 10 });

            // ❗ DECLARE BUTTON VARIABLES FIRST
            var oSaveBtn;
            var oDraftBtn;

            // --- SAVE BUTTON ---
            oSaveBtn = new Button({
                text: "Save",
                enabled: false,
                press: function () {

                    let oModel = sap.ui.core.Element
                        .getElementById("project2::PatientList--fe::table::Patient::LineItem::CustomAction::Custom")
                        .getModel();

                    let oContext = oModel.bindContext("/customSave(...)");

                    oContext.setParameter("Patientname", oName.getValue());
                    oContext.setParameter("Patientno", oPhone.getValue());

                    oContext.execute().then(function () {
                        MessageToast.show("Saved");
                    });
                }
            });

            // --- DRAFT BUTTON ---
            oDraftBtn = new Button({
                text: "Draft",
                enabled: false,
                press: function () {

                    let oModel = sap.ui.core.Element
                        .getElementById("project2::PatientList--fe::table::Patient::LineItem::CustomAction::Custom")
                        .getModel();

                    let oContext = oModel.bindContext("/customDraft(...)");

                    oContext.setParameter("Patientname", oName.getValue());
                    oContext.setParameter("Patientno", oPhone.getValue());

                    oContext.execute().then(function () {
                        MessageToast.show("Draft Saved");
                    });
                }
            });

            // CANCEL BUTTON
            var oCancelBtn = new Button({
                text: "Cancel",
                press: function () {
                    oDialog.close();
                }
            });

            function validate() {
                debugger;
                var valid =
                    oName.getValue().trim() &&
                    /^[0-9]{10}$/.test(oPhone.getValue());

                oSaveBtn.setEnabled(valid);
                oDraftBtn.setEnabled(valid);
            }

            oName.attachLiveChange(validate);
            oPhone.attachLiveChange(validate);

            // UI Layout (NO ID FIELD)
            var oVBox = new VBox({
                items: [
                    new HBox({ items: [new Label({ text: "Name:", width: "120px" }), oName] }),
                    new HBox({ items: [new Label({ text: "Phone:", width: "120px" }), oPhone] })
                ]
            });

            // DIALOG
            var oDialog = new Dialog({
                title: "Patient Details",
                contentWidth: "420px",
                content: [oVBox],
                buttons: [oSaveBtn, oDraftBtn, oCancelBtn],
                afterClose: function () { oDialog.destroy(); }
            });

            oDialog.open();
        }
    };
});
