import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import ErrorToaster from "../SharedComponents/Toast/ErrorToaster";
// ruleEditorData[0]?.subcategories[0]?.datapoints;
const ruleEditorData = [
  {
    id: 1,
    category: "identities",
    subcategories: [
      {
        id: 1,
        name: "email",
        datapoints: [
          "email",
          "disposable",
          "first_name",
          "suspect",
          "smtp_score",
          "overall_score",
          "common",
          "spam_trap_score",
          "recent_abuse",
          "fraud_score",
          "frequent_complainer",
          "suggested_domain",
          "domain_velocity",
          "domain_trust",
          "user_activity",
          "phone_numbers",
          "first_seen_human",
          // "domain_age"
          "domain_age_human",
          "domain_age_timestamp",
          "domain_age_iso",
          "risky_tld",
          "spf_record",
          "dmarc_record",
          "mx_records",
          "generic",
          "first_seen_iso",
          "addresses_amount",
          "first_seen_date",
        ],
      },
      {
        id: 2,
        name: "phone",
        datapoints: [
          "valid",
          "fraud_score",
          "recent_abuse",
          "voip",
          "prepaid",
          "risky",
          "name",
          "true_caller_operator",
          "line_type",
          "true_caller_address",
          "true_caller__city",
          "true_caller_country_code",
          "true_caller_zipcode",
          "true_caller_timezone",
          "spammer",
          "telegram_status",
          "associated_emails",
        ],
      },
      {
        id: 3,
        name: "ip",
        datapoints: [
          "proxy",
          "hostname",
          "isp",
          "organization",
          "asn",
          "country",
          "city",
          "region",
          "time_zone",
          "latitude",
          "longitude",
          "connection_type",
          "recent_fraud",
          "bot_activity",
          "vpn",
          "tor",
          "fraud_score",
          "frequent_fraud",
          "high_risk_attacks",
          "shared_connection",
          "dynamic_connection",
          "security_scanner",
          "trusted_network",
        ],
      },
    ],
  },
  {
    id: 3,
    category: "darknet",
    subcategories: [],
    datapoints: [
      "data_leaks_first_seen",
      "data_leaks_last_seen",
      "data_leaks_count",
      "data_leaks_phone_list ( [ ] )",
      "data_leaks_email_list ( [ ] )",
    ],
  },
  //   {
  //     id: 4,
  //     category: "Reverse Image",
  //     subcategories: [],
  //     datapoints: [],
  //   },
  {
    id: 5,
    category: "bargadData",
    subcategories: [],
    datapoints: [
      "mobileNumber",
      "timeToFillForm",
      "singleOtpAttempt",
      "multipleOtpAttempts",
      "timeSpentPerPage",
      "mockSetting",
      "routedDevice",
      "remoteAccessDetected",
      "accelerometerEvents",
      "installedApplications",
      "batteryStatus",
      "callStatus",
      "clipboardCopyEvents",
      "clipboardPasteEvents",
      "clipboardCutEvents",
      "keyEvents[]",
      "backspaceCount",
      "deleteKeyCount",
      "remoteAccessTrojanDetected",
      "numericKeyTypeInfo",
      "ambientLightLevel",
      "deviceLocation",
      "longPressEvents[]",
      "swipeEvents",
      "gyroscopeData",
      "orientation3D",
      "screenResolutionInches",
      "pinchEventsCount",
      "proximitySensorData",
      "screenOrientation",
      "significantMotionEvents",
      "tapEvents",
      "wifiConnection",
      "screenElements[]",
      "androidId",
      "imeiNumber",
      "appName",
      "appVersion",
      "bluetoothDevices[]",
      "coreCount",
      "deviceFingerprint",
      "deviceHardware",
      "deviceHardwareValue",
      "deviceManufacturer",
      "deviceManufacturerName",
      "deviceModel",
      "deviceProduct",
      "timeZoneOffset",
      "isEmulator",
      "botDetected",
      "displaySettingsResolution",
      "availableKeyboards",
      "availableLanguages[]",
      "localIpAddress",
      "globalIpAddress",
      "macAddress",
      "mainLanguage",
      "deviceMemoryRam",
      "networkInterfaces",
      "osVersion",
      "sensorList[]",
      "simData",
      "wifiHistory",
      "tlsDetails",
      "audioSettings",
      "fontsInfo[]",
      "domSettings",
    ],
  },
];

function AddRuleDialogBox({
  setOpenDialog,
  setRuleSelectedForEditting,
  ruleSelectedForEditting,
  ListOfCategories,
  fetchData,
}) {
  console.log(`chosen `, ruleSelectedForEditting);
  // State for all controlled components
  // Section 1
  const [nameState, setNameState] = useState("");
  const [ruleCategoryState, setRuleCategoryState] = useState("identities");
  const [ruleDescriptionState, setRuleDescriptionState] = useState("");
  const [ruleJson, setRuleJson] = useState("");

  // Section 2

  const [categoryKeyState, setCategoryKeyState] = useState(
    (() => {
      let name =
        ruleEditorData.length > 0 ? ruleEditorData[0]?.category || "" : "";
      // if category does not exist on 0th index object then too , the index will be 0 and not -1
      let index = ruleEditorData.length > 0 ? 0 : -1;

      return { name, index };
    })(),
  );

  const [subCategoryKeyState, setSubCategoryKeyState] = useState(
    (() => {
      let name =
        ruleEditorData.length > 0
          ? ruleEditorData[0]?.subcategories?.length > 0
            ? ruleEditorData[0]?.subcategories[0]?.name
            : ""
          : "";

      return { name, index: name === "" ? -1 : 0 };
    })(),
  );

  const [categoryState, setCategoryState] = useState(
    (() => {
      let allCategories = ruleEditorData?.reduce((acc, elem) => {
        return acc.concat(elem?.category || "NO-DATA");
      }, []);
      return allCategories;
    })(),
  );

  const [subCategoryState, setSubCategoryState] = useState(
    (() => {
      let allSubCategories = ruleEditorData[0]?.subcategories?.reduce(
        (acc, elem) => {
          return acc.concat(elem?.name || "NO-DATA");
        },
        [],
      );
      return allSubCategories;
    })(),
  );

  const [dataPointState, setDataPointState] = useState(
    (() => {
      return (
        ruleEditorData[0]?.subcategories[0]?.datapoints ||
        ruleEditorData[0]?.datapoints ||
        []
      );
    })(),
  );

  // DONE
  const handleCategoryChange = (category) => {
    // index of category
    const findIndex = ruleEditorData.findIndex(
      (elem) => elem.category === category,
    );
    // all subcategories for that category
    // if no subcategires then empty array
    let allSubCategories = ruleEditorData[findIndex]?.subcategories?.reduce(
      (acc, elem) => {
        return acc.concat(elem?.name);
      },
      [],
    );
    // console.log(allSubCategories);

    setSubCategoryState(allSubCategories);
    let allDataPointsCorrespondingToSubCategoies =
      allSubCategories?.length === 0
        ? ruleEditorData[findIndex]?.datapoints
        : ruleEditorData[findIndex]?.subcategories[0]?.datapoints || [];
    setCategoryKeyState({ name: category, index: findIndex });
    setDataPointState(allDataPointsCorrespondingToSubCategoies);
  };

  const handleSubCategoryChange = (subcategoriesValue) => {
    const { name, index } = categoryKeyState;
    console.log(`categoryKeyState`, name, index);
    let allDataPointsCorrespondingToSubCategoies =
      ruleEditorData[index]?.subcategories?.filter(
        (elem) => elem.name === subcategoriesValue,
      )[0]?.datapoints || [];
    console.log(allDataPointsCorrespondingToSubCategoies);

    setSubCategoryKeyState({ name: subcategoriesValue, index: -1 });
    setDataPointState(allDataPointsCorrespondingToSubCategoies);
  };

  useEffect(() => {
    setRuleJson(JSON.stringify(ruleSelectedForEditting?.rulesJson) || []);
    setNameState(ruleSelectedForEditting?.name || "");
    // setRuleCategoryState(ruleSelectedForEditting?.category || "");
    setRuleDescriptionState(ruleSelectedForEditting?.description || "");
  }, [ruleSelectedForEditting]);

  const handleSaveRule = async () => {
    try {
      if (ruleSelectedForEditting) {
        console.log(ruleSelectedForEditting);
        ruleSelectedForEditting.name = nameState;
        ruleSelectedForEditting.category = ruleCategoryState;
        ruleSelectedForEditting.description = ruleDescriptionState;
        ruleSelectedForEditting.rulesJson = JSON.parse(ruleJson);

        console.log("after", ruleSelectedForEditting);
        console.log("ruleCategoryState", ruleCategoryState);
        try {
          let updateRule = await axios.patch(
            `${process.env.REACT_APP_BASE_URL}/api/v1/updaterules/rule_configuration`,
            [ruleSelectedForEditting],
            {
              withCredentials: true,
              headers: {
                "Content-Type": "application/json",
                // 'Authorization': `Bearer ${yourAuthToken}` // if needed
              },
            },
          );
          console.log("xxxxxxxxxxxxxx", updateRule);

          setOpenDialog((prev) => !prev);
          toast.success(" Rule has been updated successfully!", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: true,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            style: { zIndex: 100000 },
          });
        } catch (err) {
          ErrorToaster(`System Error : ${err.message}`);
          console.log(err);
        }
      } else {
        try {
          let data = {
            name: nameState,
            category: ruleCategoryState,
            description: ruleDescriptionState,
            ruleJson: JSON.stringify(ruleJson),
          };
          let addRule = await axios.post(
            `${process.env.REACT_APP_BASE_URL}/api/v1/rule_configuration/addrule`,
            data,
            {
              withCredentials: true,
              headers: {
                "Content-Type": "application/json",
                // 'Authorization': `Bearer ${yourAuthToken}` // if needed
              },
            },
          );

          setOpenDialog((prev) => !prev);
          toast.success("Rule has been added successfully!", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: true,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            style: { zIndex: 100000 },
          });
          console.log(addRule);
        } catch (err) {
          ErrorToaster(`System Error : ${err.message}`);
          console.log(err);
        }
      }
      setTimeout(() => {
        fetchData();
      }, 1000);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      id="parentDiv"
      style={{
        height: "80vh",
        width: "80vw",
        backgroundColor: "white",
        position: "fixed",
        top: "10vh",
        left: "10vw",
        zIndex: 1000,
        borderRadius: "20px",
        padding: "20px",
      }}
    >
      {/* Header */}
      <h2 style={{ color: "green", textAlign: "center", marginBottom: "20px" }}>
        {!ruleSelectedForEditting ? "Add " : "Edit "}Rule Details
      </h2>

      {/* First Section: Name and Rule Category */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "20px",
        }}
      >
        <div style={{ width: "48%" }}>
          <label>Rule Name:</label>
          <input
            type="text"
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "5px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
            value={nameState}
            onChange={(e) => setNameState(e.target.value)}
          />
        </div>
        <div style={{ width: "48%" }}>
          <label>Rule Category:</label>
          <select
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "5px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
            value={ruleCategoryState}
            onChange={(e) => {
              console.log(e.target.value);
              setRuleCategoryState(e.target.value);
            }}
          >
            {/* {mode==="ADD" ? [ruleSelectedForEditting===null ? ...categoryState : ruleCategoryState  ].categoryState?.map((category, index) => (
              <option key={index} value={category}>{category}</option>
            )) : []?.map((category, index) => (
              <option key={index} value={category}>{category}</option>
            ))  } */}
            {/* {ruleSelectedForEditting === null
              ? categoryState.map((category, index) => (
                  <option key={index} value={category}>
                    {category}
                  </option>
                ))
              : [...ListOfCategories.current].map((category, index) => (
                  <option key={index} value={category}>
                    {category}
                  </option>
                ))} */}
            {["identities", "darkNet", "bargadData"].map((val, index) => (
              <option key={index} value={val}>
                {val}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Rule Description - changed to 2 rows */}
      <div style={{ marginBottom: "20px" }}>
        <label>Rule Description:</label>
        <textarea
          style={{
            width: "100%",
            padding: "8px",
            marginTop: "5px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
          rows={2}
          value={ruleDescriptionState}
          onChange={(e) => setRuleDescriptionState(e.target.value)}
        />
      </div>

      {/* ------------------------> SECTION 2 */}

      {/* Datapoints Reference section - all 3 select boxes on same line */}
      <div
        style={{
          borderTop: "1px solid black",
          borderBottom: "1px solid black",
          padding: "15px 0",
          marginBottom: "15px",
        }}
      >
        <h3 style={{ margin: "0 0 15px 0" }}>Attributes:</h3>

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div style={{ width: "30%" }}>
            <label>Category:</label>
            <select
              // disabled={categoryKeyState.index===-1}
              style={{
                width: "100%",
                padding: "8px",
                marginTop: "5px",
                borderRadius: "5px",
                border: "1px solid #ccc",
              }}
              value={categoryKeyState.name}
              onChange={(e) => handleCategoryChange(e.target.value)}
            >
              {categoryState?.map((category, index) => (
                <option key={index} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div style={{ width: "30%" }}>
            <label>Sub-Category:</label>
            <select
              disabled={subCategoryState?.length === 0}
              style={{
                width: "100%",
                padding: "8px",
                marginTop: "5px",
                borderRadius: "5px",
                border: "1px solid #ccc",
              }}
              value={subCategoryKeyState.name}
              onChange={(e) => handleSubCategoryChange(e.target.value)}
            >
              {subCategoryState?.map((subCategory, index) => (
                <option key={index} value={subCategory}>
                  {subCategory}
                </option>
              ))}
            </select>
          </div>

          <div style={{ width: "30%" }}>
            <label>Data-Points:</label>
            <select
              disabled={dataPointState?.length === 0}
              style={{
                width: "100%",
                padding: "8px",
                marginTop: "5px",
                borderRadius: "5px",
                border: "1px solid #ccc",
              }}
            >
              {dataPointState?.map((dataPoint, index) => (
                <option key={index} value={dataPoint}>
                  {dataPoint}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Rule JSON - changed to 5 rows */}
      <div style={{ marginBottom: "20px" }}>
        <label>Rule JSON:</label>
        <textarea
          style={{
            width: "100%",
            padding: "8px",
            marginTop: "5px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
          rows={5}
          value={ruleJson}
          onChange={(e) => setRuleJson(e.target.value)}
          placeholder="<<json>>"
        />
      </div>

      {/* Save Button */}
      <div style={{ display: "flex", justifyContent: "center", gap: "100px" }}>
        <button
          style={{
            padding: "8px 24px",
            backgroundColor: "white",
            border: "1px solid #ccc",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={handleSaveRule}
        >
          Save
        </button>
        <button
          style={{
            padding: "8px 24px",
            backgroundColor: "white",
            border: "1px solid #ccc",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={() => {
            setRuleSelectedForEditting(() => null);
            setOpenDialog((prev) => !prev);
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default AddRuleDialogBox;
