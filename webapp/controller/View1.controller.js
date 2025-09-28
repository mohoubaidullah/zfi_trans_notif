var objVar = {
	NotificationID: "",
	PayerId: "",
	WorkflowCycle: false,
	AllowChanges: true
};
sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/core/Fragment",
	"sap/ui/model/Filter",
	"sap/m/MessagePopover",
	"sap/m/MessageBox",
	"sap/ui/model/FilterOperator",
	"sap/m/MessageToast",
	"sap/ui/model/SimpleType",
	"sap/ui/model/ValidateException",
	"sap/ui/model/json/JSONModel"
], function (Controller, Fragment, Filter, MessagePopover, MessageBox, FilterOperator, MessageToast, SimpleType, ValidateException,
	JSONModel) {
	"use strict";

	return Controller.extend("zfi_ncb.zfi_trans_notif.controller.View1", {
		onInit: function () {

			var oMessageManager, oView;
			if (window.sap.ushell && window.sap.ushell.Container) {
				objVar.currentUser = window.sap.ushell.Container.getUser().getId();
			}
			oView = this.getView();
			oMessageManager = sap.ui.getCore().getMessageManager();
			oView.setModel(oMessageManager.getMessageModel(), "message");
			var string = "";
			var complete_url = window.location.href;
			var onView = {};
			debugger;
			var pieces = complete_url.split("ccc");
			if (pieces.length > 1) {
				string = pieces[1];
				objVar.NotificationID = string.substr(1, 10);

				onView = {
					CommentL1: false,
					CommentL2: false,
					CommentL3: false
						//onSave: false
				};
				var oModel = this.getView().getModel();
				// var headers = oModel.getHeaders();
				// headers["X-Requested-With"] = 'X';
				// oModel.getHeaders(headers);
				var sPath = "/NotificationDetailSet('" + objVar.NotificationID + "')";
				var that = this;
				oModel.read(sPath, {
					success: function (oData, response) {
						if (oData.CurrentApproval === "L1") {
							//onView.CommentL1 = true;
							that.getView().getModel("localModel").setProperty("/CommentL1", true);
						} else if (oData.CurrentApproval === "L2") {
							that.getView().getModel("localModel").setProperty("/CommentL2", true);
						} else if (oData.CurrentApproval === "L3") {
							that.getView().getModel("localModel").setProperty("/CommentL3", true);
						}

						var oModel3 = new sap.ui.model.json.JSONModel(oData);

						var osf = that.getView().byId("SimpleFormChange354");
						osf.setModel(oModel3);

						sPath = "/CommentsSet('" + objVar.NotificationID + "')";
						var osfComment = that.getView().byId("idCommentsAll");
						oModel.read(sPath, {
							success: function (oDataComments, responseComment) {
								var oModel1 = new sap.ui.model.json.JSONModel(oDataComments);
								osfComment.setModel(oModel1);
								objVar.Comments = oDataComments;

							},
							error: function (oError) {}
						});
					},
					error: function (oData, response) {
						sap.m.MessageToast.show("No Data retreived");
					}
				});

			}
			this.oLocalModel = new sap.ui.model.json.JSONModel(onView);
			this.oLocalModel.setDefaultBindingMode(sap.ui.model.BindingMode.OneWay);
			oView.setModel(this.oLocalModel, "localModel");

		},
		onSaveComments: function (oEvent) {
			// var that = this;
			var oModel = this.getOwnerComponent().getModel();
			if (!objVar.Comments) {
				objVar.Comments = {};
			}
			objVar.Comments.NotifId = objVar.NotificationID;
			objVar.Comments.Commentsl1 = this.getView().byId("idCommentsL1").getValue();
			objVar.Comments.Commentsl2 = this.getView().byId("idCommentsL2").getValue();
			objVar.Comments.Commentl3s = this.getView().byId("idCommentsL3").getValue();

			oModel.create("/CommentsSet",
				objVar.Comments, {
					success: function (data) {

						objVar.zmsg = "Comment Saves Successfully";
						MessageToast.show(objVar.zmsg, {
							duration: 1000, // default
							width: "30em", // default
							my: "center center", // default
							at: "center center", // default
							of: window, // default
							offset: "0 0", // default
							collision: "fit fit", // default
							onClose: null, // default
							autoClose: true, // default
							animationTimingFunction: "ease", // default
							animationDuration: 1000, // default
							closeOnBrowserNavigation: true // default
						});

					},
					error: function (oError) {
						MessageToast.show("Error while submitting request. Please Try again.", {
							duration: 9000, // default
							width: "30em", // default
							my: "center center", // default
							at: "center center", // default
							of: window, // default
							offset: "0 0", // default
							collision: "fit fit", // default
							onClose: null, // default
							autoClose: true, // default
							animationTimingFunction: "ease", // default
							animationDuration: 1000, // default
							closeOnBrowserNavigation: true // default
						});
					}
				});

		},
		formatterStatus: function (status) {
			switch (status) {
			case "P":
				return "Pending";
			case "A":
				return "Approved";
			case "R":
				return "Rejected";
			case "E":
				return "Error";
			case "I":
				return "In Progress";
			case "N":
				return "Not Applicable";
			default:
				return status;
			}
		},
		onSignature: function (oEvent) {
			var signature = {
				NotifId: objVar.NotificationID
			};
			var oModel = this.getOwnerComponent().getModel();
			oModel.create("/SignatureSet",
				signature, {

					success: function (data) {
						MessageToast.show("Successfuly Digitally Signed.", {
							duration: 9000, // default
							width: "30em", // default
							my: "center center", // default
							at: "center center", // default
							of: window, // default
							offset: "0 0", // default
							collision: "fit fit", // default
							onClose: null, // default
							autoClose: true, // default
							animationTimingFunction: "ease", // default
							animationDuration: 1000, // default
							closeOnBrowserNavigation: true // default
						});

					},
					error: function (oError) {
						//	
						MessageToast.show("Error while Singing request. Please Try again.", {
							duration: 9000, // default
							width: "30em", // default
							my: "center center", // default
							at: "center center", // default
							of: window, // default
							offset: "0 0", // default
							collision: "fit fit", // default
							onClose: null, // default
							autoClose: true, // default
							animationTimingFunction: "ease", // default
							animationDuration: 1000, // default
							closeOnBrowserNavigation: true // default
						});

					}
				});
		}
	});
});