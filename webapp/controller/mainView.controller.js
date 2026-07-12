sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("logaligroup.invoices.controller.mainView", {
        onInit() {
            const oJSONModel = new JSONModel();
            oJSONModel.loadData(
                sap.ui.require.toUrl(
                    "logaligroup/invoices/model/SelectionScreenMenu.json"
                )
            );
            this.getView().setModel(oJSONModel, "selectionScreen");
        },
        onFilter(oEvent){

        },
        onClearFilter(){
            const oModelSelScreen = this.getView().getModel("selectionScreen")
            oModelSelScreen.setProperty("/ShipName", "")
            oModelSelScreen.setProperty("/CountryKey", "")
        }
    });
});