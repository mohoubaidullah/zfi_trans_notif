/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"zfi_ncb/zfi_trans_notif/test/integration/AllJourneys"
	], function () {
		QUnit.start();
	});
});