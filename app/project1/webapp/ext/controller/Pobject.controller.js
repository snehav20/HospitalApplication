sap.ui.define(['sap/ui/core/mvc/ControllerExtension'], function (ControllerExtension) {
	'use strict';

	return ControllerExtension.extend('project1.ext.controller.Pobject', {
		// this section allows to extend lifecycle hooks or hooks provided by Fiori elements
		override: {
			/**
			 * Called when a controller is instantiated and its View controls (if available) are already created.
			 * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
			 * @memberOf project1.ext.controller.Pobject
			 */
			onInit: function () {
				// you can access the Fiori elements extensionAPI via this.base.getExtensionAPI
				var oModel = this.base.getExtensionAPI().getModel();
			},
			routing: {
				onAfterBinding: async function (oContext) {
					debugger
					var payment = await oContext.requestObject(); 
					const status = payment.PaymentStatus
					//const status = sap.ui.core.Element.getElementById("project1::PatientObjectPage--fe::table::PatienttoAppointmet::LineItem::Appointment-innerTable").getText();

					console.log("PaymentStatus:", status, oContext.getObject());

					if (status === "Pending") {
						const EditButton = sap.ui.core.Element.getElementById("project1::PatientObjectPage--fe::StandardAction::Edit").setEnabled(false)
					}
					else{
					const EditButton = sap.ui.core.Element.getElementById("project1::PatientObjectPage--fe::StandardAction::Edit").setEnabled(true)
					
    debugger;

    // Wait for FE to finish creating controls
    setTimeout(() => {

        // 1. Get the table
        const oTable = sap.ui.core.Element.getelementById("project1::PatientObjectPage--fe::table::PatienttoAppointmet::LineItem");           
				})
			

        if (!oTable) {
            console.error("Child table not found yet!");
            return;
        }

        // 2. Get binding for rows
        const oBinding = oTable.getBinding("items");

        if (!oBinding) {
            console.error("Child table binding not ready!");
            return;
        }

        // 3. Get loaded data
        const aRows = oBinding.getCurrentContexts().map(c => c.getObject());

        console.log("Child table rows:", aRows);

        // ---- Now you can check status of rows ----
        var Status = aRows.some(r => r.patientStatus === "Pending");

        if (Status) {
            const oEditButton = sap.ui.getCore().byId(
                "patient::patientObjectPage--fe::StandardAction::Edit"
            );
            if (oEditButton) oEditButton.setEnabled(false);
        }

					}
				},
			}
		}
			
			})
		
		});


