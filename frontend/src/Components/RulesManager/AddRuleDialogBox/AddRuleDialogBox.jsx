import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { ErrorToaster } from "../../SharedComponents/Toast";
// ruleEditorData[0]?.subcategories[0]?.datapoints;

const ruleEditorData = [
  {
    id: 1,
    category: "Identities",
    subcategories: [
      {
        id: 1,
        name: "Email",
        datapoints: [
          "Email_Linked_To_This_ID",
          "Email_Temporary",
          "Email_User_Name",
          "Email_Linked_To_Phone_Nos",
          "Email_Generic",
          "Email_Popular_Domain",
          "Email_Activity",
          "Email_Spam_Trap_Score",
          "Email_Frequent_Complaint_History",
          "Email_Suspicious",
          "Email_Recent_Abuse_Activity",
          "Email_Risk_Score",
          "Email_Domain_Activity",
          "Email_Domain_Trust",
          "Email_Domain_Corrected",
          "Email_Sender_Reputation_Score",
          "Email_Overall_Risk_Score",
          "Email_Risky_Extension",
          "Email_Sender_Validation",
          "Email_Phishing",
          "Email_Mail_Exchange",
          "Email_Valid",
          "Email_Be_Delivered",
          "Email_Domain_Age",
          "Email_Match_Internal",
          "Email_Google_Name_Valid",
          "Email_Format",
          "Email_Contains_Only_One_Digit",
          "Email_Contains_Stop_Words",
          "Email_Name_Risk_Type",
          "Email_Vowels_Counts",
          "Email_Consonants_Counts",
          "Email_Username_Length",
          "Email_Digit_Count",
          "Email_Social_Profile_Picture",
          "Email_Linked_to_this_ID",
        ],
      },
      {
        id: 2,
        name: "Phone",
        datapoints: [
          "Phone_No_Linked",
          "Phone_No_Valid",
          "Phone_No_Linked_To_Email",
          "Phone_No_User_Name",
          "Phone_No_Line_Type",
          "Phone_No_Risk_Score",
          "Phone_No_Recently_Abused_Activity",
          "Phone_No_Spam",
          "Phone_No_Internet_Based",
          "Phone_No_Prepaid",
          "Phone_No_Risky_Activity",
          "Phone_No_Active",
          "Phone_No_Country",
          "Phone_No_City",
          "Phone_No_Region",
          "Phone_No_Zip_Code",
          "Phone_No_Timezone",
          "Phone_No_Matches",
          "Phone_No_Social_Media_Profile_Picture",
          "Phone_No_Leaks_count",
          "Phone_No_Network_Carrier",
          "Phone_No_Activity",
          "Phone_No_List_Of_Linked_Phone_Numbers",
        ],
      },
      {
        id: 3,
        name: "Ip",
        datapoints: [
          "IP",
          "IP_Country",
          "IP_City",
          "IP_Region",
          "IP_Timezone",
          "IP_Connection_Type",
          "IP_Latitude",
          "IP_Longitude",
          "IP_Internet_Service_Provider",
          "IP_Organization",
          "IP_ASN",
          "IP_Proxy",
          "IP_Virtual_Private_Network",
          "IP_TOR_Network",
          "IP_Recent_Fraud",
          "IP_Recent_Bot_Activity",
          "IP_Crawler_Activity",
          "IP_Frequent_Fraud_History",
          "IP_High_Risk_Attack_Record",
          "IP_Shared_By_Many_Users",
          "IP_Dynamic_Connection",
          "IP_Trusted",
          "IP_Risk_Score",
        ],
      },
    ],
  },
  {
    id: 3,
    category: "Darknet",
    subcategories: [],
    datapoints: [
      "Data_Leak_First_Seen_Date",
      "Data_Leak_Last_Seen_Date",
      "Data_Leak_Number_of_Breaches",
      "Email_Data_Leaks_Count",
      "Email_Data_Leaks_List",
      "Email_Leaks_First_Seen",
      "Email_Leaks_Last_Seen",
      "Phone_No_List_of_Data_Leaks",
      "Phone_No_First_Seen_Data_Leaks",
      "Phone_No_Last_Seen_Data_Leaks",
      "Data_Leak_Phone_Numbers",
      "Data_Leak_Emails",
      "Data_Leak_Full_Names",
      "Data_Leak_Aliases_or_Alternate_Names",
      "Data_Leak_Compromised_Accounts",
      "Data_Leak_Physical_Addresses",
      "Data_Leak_Gender_Information",
      "Data_Leak_Date_of_Birth",
    ],
  },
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
  {
    id: 6,
    category: "SocialMedia",
    subcategories: [
      {
        id: 1,
        name: "SocialApps",
        datapoints: [
          "Facebook_Account_URL",
          "Facebook_Followers_Count",
          "Facebook_Fullname",
          "Facebook_Created_At",
          "Facebook_Location",
          "Facebook_Location_From",
          "Facebook_Photo",
          "Facebook_Probability",
          "Facebook_Username",

          "Github_Id",
          "Github_Account_URL",
          "Github_Created_At",
          "Github_Fullname",
          "Github_Photo",
          "Github_Username",
          "Github_Gravatar_Id",
          "Github_Type",
          "Github_Site_Admin",
          "Github_Company",
          "Github_Blog",
          "Github_Location",
          "Github_Email",
          "Github_Hireable",
          "Github_Bio",
          "Github_Twitter_Username",
          "Github_Public_Repos",
          "Github_Public_Gists",
          "Github_Follower",
          "Github_Following",
          "Github_Updated_At",

          "Google_Id",
          "Google_Fullname",
          "Google_Maps_Actions",
          "Google_Maps_Actions_Address",
          "Google_Maps_Actions_Name",
          "Google_Maps_Actions_URL",
          "Google_Maps_Stats",
          "Google_Photo",
          "Google_Gender",
          "Google_Created_At",

          "Gravater_Account_URL",
          "Gravater_Fullname",
          "Gravater_Photo",
          "Gravatar_Username",

          "Instagram_Fullname",
          "Instagram_Account_URL",
          "Instagram_Followers_Count",
          "Instagram_Following_Count",
          "Instagram_Latest_Reel_Media",
          "Instagram_Photo",
          "Instagram_Posts",
          "Instagram_Username",
          "Instagram_Is_Verified",
          "Instagram_Probability",
          "Instagram_Fbid",
          "Instagram_Business_Contact_Method",
          "Instagram_Is_Business_Account",

          "Telegram_Id",
          "Telegram_Username",
          "Telegram_Fullname",
          "Telegram_Photo",
          "Telegram_Bio",
          "Telegram_Description",
          "Telegram_Is_Verified",
          "Telegram_Is_Scam",
          "Telegram_Is_Fake",
          "Telegram_Status",
          "Telegram_Premium",
          "Telegram_Can_Be_Called",
          "Telegram_Support_Video_Calls",
          "Telegram_Has_Private_Calls",
          "Telegram_Is_Blocked",
          "Telegram_Last_Seen",

          "True_Caller_Comments_Count",
          "True_Caller_Fullname",
          "True_Caller_Photo",
          "True_Caller_Birthday",
          "True_Caller_Gender",
          "True_Caller_Country_Code",
          "True_Caller_Timezone",
          "True_Caller_Address",
          "True_Caller_City",
          "True_Caller_Street",
          "True_Caller_Zipcode",
          "True_Caller_Internet_Addresses",
          "True_Caller_Company",
          "True_Caller_Position",
          "True_Caller_Operator",
          "True_Caller_Top_Spammed_Countries",
          "True_Caller_Spam_Categories",
          "True_Caller_Links",

          "Twitter_Id",
          "Twitter_Account_URL",
          "Twitter_Created_At",
          "Twitter_Followers_Count",
          "Twitter_Following_Count",
          "Twitter_Fullname",
          "Twitter_Is_Verified",
          "Twitter_Location",
          "Twitter_Photo",
          "Twitter_Probability",
          "Twitter_Username",
          "Twitter_Tweet_Count",
          "Twitter_Media_Count",
          "Twitter_Favorite_Count",
          "Twitter_List_Count",
          "Twitter_Birthday",
          "Twitter_Is_Blue_Verified",
          "Twitter_Verified_Type",
          "Twitter_Is_Default",
          "Twitter_Is_Protected",

          "Youtube_Alias",
          "Youtube_Fullname",
          "Youtube_Account_URL",
          "Youtube_Created_At",
          "Youtube_Followers_Count",
          "Youtube_Photo",
          "Youtube_Probability",

          "Paypal_Name",
          "Paypal_Currency",
          "Paypal_Location",
        ],
      },
      {
        id: 2,
        name: "Linkedin",
        datapoints: [
          "Lindedin_Email",
          "Linkedin_Account_URL",
          "Lindedin_Created_At",
          "Linkedin_Followers_Count",
          "Linkedin_Friends_Count",
          "Linkedin_Fullname",
          "Linkedin_Username",
          "Linkedin_Photo",
          "Lindedin_Occupation",
          "Lindedin_Industry",
          "Linkedin_Company",
          "Linkedin_Position",
          "Linkedin_Experience_Count",
          "Lindedin_Education_Title",
          "Linkedin_Education_Count",
          "Linkedin_Location",
          "Linkedin_Description",
          "Linkedin_Probability",
        ],
      },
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
    })()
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
    })()
  );

  const [categoryState, setCategoryState] = useState(
    (() => {
      let allCategories = ruleEditorData?.reduce((acc, elem) => {
        return acc.concat(elem?.category || "NO-DATA");
      }, []);
      return allCategories;
    })()
  );

  const [subCategoryState, setSubCategoryState] = useState(
    (() => {
      let allSubCategories = ruleEditorData[0]?.subcategories?.reduce(
        (acc, elem) => {
          return acc.concat(elem?.name || "NO-DATA");
        },
        []
      );
      return allSubCategories;
    })()
  );

  const [dataPointState, setDataPointState] = useState(
    (() => {
      return (
        ruleEditorData[0]?.subcategories[0]?.datapoints ||
        ruleEditorData[0]?.datapoints ||
        []
      );
    })()
  );

  // DONE
  const handleCategoryChange = (category) => {
    // index of category
    const findIndex = ruleEditorData.findIndex(
      (elem) => elem.category === category
    );
    // all subcategories for that category
    // if no subcategires then empty array
    let allSubCategories = ruleEditorData[findIndex]?.subcategories?.reduce(
      (acc, elem) => {
        return acc.concat(elem?.name);
      },
      []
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
        (elem) => elem.name === subcategoriesValue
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
            }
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
            }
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
            {["Identities", "DarkNet", "BargadData"].map((val, index) => (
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
                  {category.slice(0, 1).toUpperCase() + category.slice(1)}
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
