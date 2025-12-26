sap.ui.define([
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/Input",
    "sap/m/VBox",
    "sap/m/Label",
    "sap/m/Image",
    "sap/m/MessageToast"
], function(Dialog, Button, Input, VBox, Label, Image, MessageToast) {
    "use strict";

    return {
        onPress: function(oEvent) {

            // --- Create image ---
            var oProfileImage = new Image({
                src: "https://via.placeholder.com/150", // replace with your image URL
                width: "150px",
                height: "150px",
                decorative: false, // accessible
                tooltip: "Profile Picture"
            });

            // --- Create input fields ---
            var oNameInput = new Input({ placeholder: "Enter your full name" });
            var oEmailInput = new Input({ placeholder: "Enter your email address" });

            // --- VBox Layout ---
            var oContent = new VBox({
                items: [
                    oProfileImage, // add image at the top
                    new Label({ text: "Name:", required: true }),
                    oNameInput,
                    new Label({ text: "Email:", required: true }),
                    oEmailInput
                ],
                width: "400px",
                renderType: "Bare",
                class: "sapUiSmallMargin"
            });

            // --- Dialog ---
            var oDialog = new Dialog({
                title: "User Information",
                content: oContent,
                beginButton: new Button({
                    text: "Submit",
                    press: function () {
                        var sName = oNameInput.getValue().trim();
                        var sEmail = oEmailInput.getValue().trim();
                        MessageToast.show("Name: " + sName + ", Email: " + sEmail);
                        oDialog.close();
                    }
                }),
                endButton: new Button({
                    text: "Cancel",
                    press: function () {
                        oDialog.close();
                    }
                }),
                afterClose: function () {
                    oDialog.destroy();
                }
            });

            oDialog.open();
        }
    };
});


