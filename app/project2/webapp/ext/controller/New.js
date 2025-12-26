sap.ui.define([
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/Input",
    "sap/m/Label",
    "sap/m/VBox",
    "sap/m/HBox",
    "sap/m/MessageBox"
], function (Dialog, Button, Input, Label, VBox, HBox, MessageBox) {
    "use strict";

    return {

        newAjax: function () {
            debugger;

            if (!this._dialog) {

                // Layout
                const oVBox = new VBox({
                    items: [
                        new HBox({
                            items: [
                                new Label({ text: "Patient Name:", width: "120px" }),
                                new Input("nameInput", { width: "200px" })
                            ]
                        }),
                        new HBox({
                            items: [
                                new Label({ text: "Phone:", width: "120px" }),
                                new Input("phoneInput", { width: "200px", maxLength: 10 })
                            ]
                        })
                    ]
                });


                // Dialog
                this._dialog = new Dialog({
                    title: "Patient Details",
                    content: [oVBox],
                    buttons: [

                        // SAVE BUTTON → Calls customSave action
                        new Button({
                            text: "Save",
                            press: async function () {
                            

                                const name = sap.ui.getCore().byId("nameInput").getValue().trim();
                                const phone = sap.ui.getCore().byId("phoneInput").getValue().trim();

                                let num = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000;

                                const payload = { Patientid: num, Patientname: name, Patientno: phone };

                                try {
                                    const obj = await $.ajax({
                                        url: "/odata/v4/my/Patient",
                                        method: "POST",
                                        contentType: "application/json",
                                        data: JSON.stringify(payload)
                                    });

                                    MessageBox.success("Patient saved successfully!");

                                    // FIX → use controller reference
                                    this._dialog.close();

                                } catch (e) {
                                    const msg = e?.responseJSON?.error?.message || e.message || "Unexpected error";
                                    MessageBox.error(msg);
                                }

                            }.bind(this)   
                        }),

                        // DRAFT BUTTON → Calls customDraft action
                        new Button({
                            text: "Draft",

                            press: async function () {
                                const name = sap.ui.getCore().byId("nameInput").getValue().trim();
                                const phone = sap.ui.getCore().byId("phoneInput").getValue().trim();

                                if (!name) {
                                    MessageBox.error("Patient name is required.");
                                    return;
                                }
                                if (!/^[0-9]{10}$/.test(phone)) {
                                    MessageBox.error("Phone number must be 10 digits.");
                                    return;
                                }
                                 let num = Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000;

                                const payload = {Patientid:num, Patientname: name, Patientno: phone };

                                try {
                                    const obj = await $.ajax({
                                        url: "/odata/v4/my/Patient",
                                        method: "POST",
                                        contentType: "application/json",
                                        data: JSON.stringify(payload)
                                    });

                                    MessageBox.success("Draft saved successfully!");
                                    console.log("customDraft response:", obj);
                                    this._dialog.close();

                                } catch (e) {
                                    const msg = e?.responseJSON?.error?.message || e.message || "Unexpected error";
                                    MessageBox.error(msg);
                                }
                            }.bind(this)
                        }),

                        // CANCEL BUTTON
                        new Button({
                            text: "Cancel",
                            press: function () { this._dialog.close(); }.bind(this)
                        })
                    ],
                    afterClose: function () {
                        this._dialog.destroy();
                        this._dialog = null;
                    }.bind(this)
                });
            }

            // Reset inputs
            sap.ui.getCore().byId("nameInput").setValue("");
            sap.ui.getCore().byId("phoneInput").setValue("");

            // Open dialog
            this._dialog.open();
        }
    };
});

