function initModel() {
	var sUrl = "/sap/opu/odata/sap/ZFI_NCB_SNB_BANK_IN_SRV/";
	var oModel = new sap.ui.model.odata.ODataModel(sUrl, true);
	sap.ui.getCore().setModel(oModel);
}