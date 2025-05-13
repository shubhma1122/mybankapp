import React, { useEffect, useState } from "react";
import { Box, CircularProgress } from "@mui/material";
import Bg from "../Assests/RuleEngineBg.png";
import BlueBg from "../Assests/blueBackground.svg";
import RuleEngineSection1 from "../Components/RuleEngine/RuleEngineSection1";
import RuleEngineSection2 from "../Components/RuleEngine/RuleEngineSection2";

const getValueForButton = (buttonNumber) => {
  const valueMap = {
    1: 0,
    2: 25,
    3: 50,
    4: 75,
    5: 100,
  };
  return valueMap[buttonNumber] || 0;
};

export default function RuleEngine() {
  const [refresh, setRefresh] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [data, setData] = useState([]);

  const fetchData = async (val = 0) => {
    try {
      console.log(val);
      if (val === 1) {
        setLoading(true);
      }
      if (isInitialLoad) {
        setLoading(true);
      }

      // setTimeout(async () => {
        // fetching rules from backend
        let res = await fetch("http://localhost:8003/api/v1/rule_configuration");
        let resData = await res.json();
        console.log(`res--------->`,resData);
        // let response = {
        //   data: [
        //     {
        //       id: 0,
        //       name: "Email Validation Rule",
        //       description:
        //         "The Email Validation Rule is a comprehensive mechanism designed to enforce the integrity and deliverability of email addresses provided by users or integrated systems. It performs syntactic analysis to confirm correct placement of the ‘@’ symbol and validates both local and domain segments against established length and format conventions. Beyond formatting checks, this rule conducts DNS lookups to verify that corresponding mail exchange (MX) records exist and that destination servers are reachable. By filtering out malformed or unreachable addresses, organizations can reduce bounce rates, minimize spam exploits, and strengthen overall system reliability. Seamless integration into the validation pipeline safeguards communication channels and enhances user trust through robust email hygiene practices.",
        //       category: "Email rules",
        //       identifier: "Default",
        //       weightage: 50,
        //       blocker: true,
        //       isEditable: false,
        //       isDeleteable: false,
        //       isBlocker: false,
        //       isEnabled: true,
        //       fileName: "email-validation-rule.js",
        //       functionName: "validateEmail",
        //     },
        //     {
        //       id: 1,
        //       name: "Mobile Number Verification Rule",
        //       description:
        //         "The Mobile Number Verification Rule provides a robust framework for validating telephone numbers submitted in user profiles, forms, or API requests. It employs international numbering standards as defined by the ITU-T E.164 specification to assess country codes, national destination codes, and subscriber number formats. Additionally, the rule checks number portability databases and applies carrier and line-type identification to distinguish between mobile, landline, and VoIP assignments. By integrating real-time carrier lookup services, it confirms that each number is active and reachable, helping to prevent fraudulent registrations, reduce invalid leads, and improve messaging deliverability. Administrators can tune acceptance criteria based on regional regulations or internal risk profiles.",
        //       category: "Mobile rules",
        //       identifier: "Default",
        //       weightage: 0,
        //       blocker: true,
        //       isEditable: false,
        //       isDeleteable: false,
        //       isBlocker: false,
        //       isEnabled: true,
        //       fileName: "mobile-verification-rule.js",
        //       functionName: "verifyMobileNumber",
        //     },
        //     {
        //       id: 2,
        //       name: "IP Reputation Rule",
        //       description:
        //         "The IP Reputation Rule evaluates the trustworthiness of incoming IP addresses by cross-referencing multiple threat intelligence sources and historical abuse databases. It analyzes patterns such as spam activity, distributed denial-of-service (DDoS) participation, botnet affiliations, and prior blacklisting events to compute a dynamic risk score. When an IP address exhibits suspicious behavior or scores beyond configurable thresholds, the rule triggers alerts or blocks traffic, preventing malicious actors from compromising application endpoints. By continuously updating reputation feeds and applying machine learning-driven anomaly detection, organizations can adapt to evolving attack vectors. This proactive filtering enhances network security, reduces fraud, and maintains service availability for legitimate users.",
        //       category: "IP rules",
        //       identifier: "Default",
        //       weightage: 50,
        //       blocker: true,
        //       isEditable: false,
        //       isDeleteable: false,
        //       isBlocker: true,
        //       isEnabled: true,
        //       fileName: "ip-reputation-rule.js",
        //       functionName: "evaluateIpReputation",
        //     },
        //     {
        //       id: 3,
        //       name: "Dark Web Exposure Rule",
        //       description:
        //         "The Dark Web Exposure Rule monitors cyber-underground marketplaces and leak repositories to detect compromised credentials, personally identifiable information (PII), and organizational data. It leverages threat intelligence feeds and automated crawling techniques to index new breach disclosures, then correlates exposed artifacts with internal asset inventories or user databases. When matches are found, security teams receive real-time notifications to initiate incident response workflows, enforce password resets, and tighten access controls. By integrating this rule into risk management platforms, companies can reduce dwell time for attackers, mitigate reputational damage, and comply with regulatory breach notification requirements. Continuous monitoring fosters a proactive cybersecurity stance against emerging dark web threats.",
        //       category: "Dark Web Rules",
        //       identifier: "Default",
        //       weightage: 0,
        //       blocker: true,
        //       isEditable: false,
        //       isDeleteable: false,
        //       isBlocker: false,
        //       isEnabled: true,
        //       fileName: "dark-web-exposure-rule.js",
        //       functionName: "monitorDarkWebLeaks",
        //     },
        //     {
        //       id: 4,
        //       name: "High-Risk Phone Usage Rule",
        //       description:
        //         "The High-Risk Phone Usage Rule identifies telephone numbers with a history of abuse patterns such as fraud, spam campaigns, and suspicious call volumes. It analyzes call detail records (CDRs), user reports, and external threat feeds to assign risk tiers. Numbers flagged as high-risk trigger downstream workflows that can include additional authentication steps, manual review, or outright blocking of transactions. By enforcing this rule, organizations can proactively mitigate phone-based social engineering attacks, voice-phishing (vishing), and subscription fraud. Configurable parameters allow tuning of response actions based on risk appetite. This targeted approach enhances communication integrity while maintaining a frictionless experience for legitimate callers.",
        //       category: "Mobile rules",
        //       identifier: "Default",
        //       weightage: 0,
        //       blocker: false,
        //       isEditable: false,
        //       isDeleteable: false,
        //       isBlocker: false,
        //       isEnabled: false,
        //       fileName: "high-risk-phone-usage-rule.js",
        //       functionName: "assessPhoneRisk",
        //     },
        //     {
        //       id: 5,
        //       name: "Bot Traffic Detection Rule",
        //       description:
        //         "The Bot Traffic Detection Rule distinguishes human user interactions from automated requests by analyzing behavior metrics such as request frequency, mouse movement patterns, browser fingerprinting, and session timing. It leverages statistical models and challenge-response tests (CAPTCHAs) to assign confidence scores. When the likelihood of bot activity exceeds predefined thresholds, mitigation actions such as rate limiting, challenge issuance, or session invalidation are triggered. By continuously refining detection algorithms with machine learning, this rule adapts to emerging bot frameworks and scripts. Implementing this rule reduces fraudulent account creations, credential stuffing, and content scraping, while preserving user experience through adaptive risk-based authentication measures.",
        //       category: "Bot rules",
        //       identifier: "Default",
        //       weightage: 25,
        //       blocker: false,
        //       isEditable: false,
        //       isDeleteable: false,
        //       isBlocker: false,
        //       isEnabled: true,
        //       fileName: "bot-traffic-detection.js",
        //       functionName: "detectBotTraffic",
        //     },
        //     {
        //       id: 6,
        //       name: "Malicious Bot Network Rule",
        //       description:
        //         "The Malicious Bot Network Rule identifies clusters of coordinated bot activity by correlating traffic patterns across multiple IPs, geolocations, and device fingerprints. It constructs graph-based models to detect distributed request bursts, shared header anomalies, and synchronized session behaviors indicative of botnets. Once a network is flagged, automated blocks or throttling policies can be applied to all associated endpoints, preventing large-scale scraping, fraud campaigns, or denial-of-service attempts. This rule integrates with threat intelligence platforms to receive updated signatures of known botnet controllers. By proactively disrupting malicious bot infrastructures, organizations safeguard application performance and protect sensitive data from automated harvesting.",
        //       category: "Bot rules",
        //       identifier: "Default",
        //       weightage: 75,
        //       blocker: true,
        //       isEditable: false,
        //       isDeleteable: false,
        //       isBlocker: true,
        //       isEnabled: true,
        //       fileName: "malicious-bot-network.js",
        //       functionName: "detectBotNetwork",
        //     },
        //     {
        //       id: 7,
        //       name: "Device Resolution Compliance Rule",
        //       description:
        //         "The Device Resolution Compliance Rule validates client device screen resolutions and hardware attributes to detect emulators, headless browsers, and virtual machines often used in automated attacks. It evaluates viewport dimensions, pixel ratios, and available device APIs to confirm consistency with known device profiles. Mismatches trigger additional verification challenges or logging for manual review. By verifying genuine user environments, this rule helps prevent fraud scenarios involving automated scripts running on non-standard devices. It also supports customizable whitelists for enterprise-approved hardware and enforces compliance with organizational endpoint security policies. Accurate device profiling reduces false positives and maintains a seamless experience for legitimate users.",
        //       category: "Device rules",
        //       identifier: "Default",
        //       weightage: 100,
        //       blocker: false,
        //       isEditable: false,
        //       isDeleteable: false,
        //       isBlocker: false,
        //       isEnabled: true,
        //       fileName: "device-resolution-rule.js",
        //       functionName: "validateDeviceResolution",
        //     },
        //     {
        //       id: 8,
        //       name: "Address Quality Scoring Rule",
        //       description:
        //         "The Address Quality Scoring Rule evaluates postal addresses supplied by users by verifying components such as street names, city, state, and postal codes against authoritative reference datasets. It applies fuzzy matching and geocoding services to correct common typos and to standardize formatting. Each address is assigned a quality score based on completeness, validation confidence, and geolocatability. Low-scoring entries can be flagged for manual review, auto-correction, or rejection, ensuring accurate shipping, billing, and identity verification. By integrating this rule into customer onboarding and order processing workflows, organizations can reduce delivery failures, enhance customer satisfaction, and maintain high data hygiene standards.",
        //       category: "Address Quality rules",
        //       identifier: "Default",
        //       weightage: 100,
        //       blocker: false,
        //       isEditable: false,
        //       isDeleteable: false,
        //       isBlocker: false,
        //       isEnabled: true,
        //       fileName: "address-quality-scoring.js",
        //       functionName: "scoreAddressQuality",
        //     },
        //     {
        //       id: 9,
        //       name: "Transaction Velocity Rule",
        //       description:
        //         "The Transaction Velocity Rule monitors the pace and frequency of financial or transactional operations initiated by a single user, account, or payment instrument within a rolling time window. It counts events such as purchases, transfers, or login attempts, comparing them against dynamic thresholds that adapt to user behavior patterns. Sudden spikes or sustained high volumes beyond acceptable limits trigger mitigation actions like risk scoring, multi-factor authentication prompts, or temporary holds. By correlating velocity anomalies with geolocation changes and device fingerprints, this rule helps detect account takeover, card-testing, or money-laundering schemes. Implementing this control reduces fraud losses while maintaining legitimate customer convenience.",
        //       category: "Transaction rules",
        //       identifier: "Custom",
        //       weightage: 25,
        //       blocker: true,
        //       isEditable: true,
        //       isDeleteable: true,
        //       isBlocker: false,
        //       isEnabled: true,
        //       fileName: "transaction-velocity-rule.js",
        //       functionName: "monitorTransactionVelocity",
        //     },
        //     {
        //       id: 10,
        //       name: "Custom Proxy Routing Rule",
        //       description:
        //         "The Custom Proxy Routing Rule enables dynamic redirection of API calls through user-defined proxy endpoints for specialized processing or enrichment. Developers can configure custom base URLs, request transformation logic, and authentication headers to integrate with external rule engines, data enrichment services, or legacy systems. The rule validates request structures, appends necessary metadata, and handles retries or failover scenarios in case of endpoint unavailability. By abstracting proxy logic within a centralized rule, teams maintain consistency across services and simplify maintenance. This customizable rule empowers organizations to extend core validation pipelines with bespoke business logic without modifying underlying application codebases.",
        //       category: "Custom",
        //       identifier: "Custom",
        //       weightage: 100,
        //       blocker: true,
        //       isEditable: true,
        //       isDeleteable: true,
        //       isBlocker: false,
        //       isEnabled: true,
        //       fileName: "custom-proxy-routing.js",
        //       functionName: "routeViaCustomProxy",
        //     },
        //     {
        //       id: 11,
        //       name: "Bot Risk Analysis Rule",
        //       description:
        //         "The Bot Risk Analysis Rule aggregates multiple bot detection signals-such as JavaScript challenges, session patterns, IP reputation, and behavioral biometrics-into a unified risk score. It weights individual signals based on historical performance and threat intelligence, offering a consolidated assessment of automation risk per session. Scores above configurable thresholds can trigger step-up authentication, CAPTCHA challenges, or outright blocking. Machine learning models continuously recalibrate the weighting parameters to adapt to emerging bot tactics. By providing a single risk indicator, this rule simplifies policy decisions and enhances the efficiency of multi-layered fraud prevention frameworks.",
        //       category: "Bot rules",
        //       identifier: "Default",
        //       weightage: 100,
        //       blocker: false,
        //       isEditable: false,
        //       isDeleteable: false,
        //       isBlocker: false,
        //       isEnabled: true,
        //       fileName: "bot-risk-analysis-rule.js",
        //       functionName: "analyzeBotRisk",
        //     },
        //     {
        //       id: 12,
        //       name: "New Custom Mobile Gateway Rule",
        //       description:
        //         "The New Custom Mobile Gateway Rule allows users to define bespoke validation and enrichment workflows for mobile numbers via external APIs. It supports both header and parameter authentication methods, enabling integration with third-party carriers or fraud intelligence vendors. Incoming requests are forwarded to the specified gateway endpoint, and responses are parsed to extract confidence scores, carrier details, and line-type classifications. Administrators can map response fields to internal schemas and set dynamic weightage thresholds to control acceptance or rejection. This rule empowers organizations to leverage specialized data providers without modifying core application logic, ensuring flexibility and rapid adaptation to evolving mobile verification requirements.",
        //       category: "Mobile rules",
        //       identifier: "Custom",
        //       weightage: 0,
        //       blocker: false,
        //       isEditable: true,
        //       isDeleteable: true,
        //       isBlocker: false,
        //       isEnabled: false,
        //       fileName: "custom-mobile-gateway-rule.js",
        //       functionName: "invokeMobileGateway",
        //     },
        //     {
        //       id: 13,
        //       name: "Custom IP Inspector Rule",
        //       description:
        //         "The Custom IP Inspector Rule delegates IP address evaluation to user-defined endpoints, allowing integration with specialized threat intelligence or compliance services. Requests containing IP data are routed to the configured API, where advanced risk assessments or regulatory checks are performed. Responses may include risk scores, geo-location metadata, and compliance flags. The rule supports secure authentication, error handling, and fallback logic to default behavior when external services are unavailable. By encapsulating custom inspection logic within a dedicated rule, organizations can maintain modularity and upgrade external integrations independently of the core processing pipeline.",
        //       category: "IP rules",
        //       identifier: "Custom",
        //       weightage: 75,
        //       blocker: true,
        //       isEditable: true,
        //       isDeleteable: true,
        //       isBlocker: true,
        //       isEnabled: true,
        //       fileName: "custom-ip-inspector.js",
        //       functionName: "inspectIpCustom",
        //     },
        //     {
        //       id: 14,
        //       name: "Geo-Fraud Detection Rule",
        //       description:
        //         "The Geo-Fraud Detection Rule correlates user geolocation, transaction origin, and device fingerprint data to spot suspicious cross-border or improbable location activities. It uses IP geolocation services, GPS metadata, and historical login patterns to compute a travel velocity indicator. When a user’s current location is inconsistent with previous sessions or physically impossible travel timelines, the rule generates alerts or enforces step-up authentication. This helps thwart account takeover, payment fraud, and mule network activities. Configurable thresholds allow business teams to balance security and user convenience. Seamless integration with risk management platforms ensures real-time response and comprehensive incident logging.",
        //       category: "Fraud rules",
        //       identifier: "Default",
        //       weightage: 50,
        //       blocker: false,
        //       isEditable: false,
        //       isDeleteable: false,
        //       isBlocker: false,
        //       isEnabled: true,
        //       fileName: "geo-fraud-detection.js",
        //       functionName: "detectGeoFraud",
        //     },
        //   ],
        // };

        // resData=resData.map((ele)=>({...ele,Weightage: ele.Action === 1 ? 100 : getValueForButton(Math.floor(Math.random() * 5) + 1)}))

        // and saving it in the localeStorage
        localStorage.setItem("RuleData", JSON.stringify(resData));
        // localStorage.setItem("ActualRuleData", JSON.stringify(resData));
        setData(resData);
        localStorage.setItem("CheckRuleData", JSON.stringify(resData));

        if (isInitialLoad) {
          setRefresh(!refresh);
          setIsInitialLoad(false);
        }

        setLoading(false);
      // }, 0);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";

    fetchData();
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <Box
    sx={{
      width: "100vw",
      height: "100vh",
      // backgroundImage: `url(${Bg})`,
      backgroundImage: `url(${BlueBg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundAttachment: "fixed",
      display: "flex",
      flexDirection: "column",
      paddingTop: "100px",
      marginTop: "-75px",
      alignItems:"center",
      justifyContent:"center"
    }}
    >
      {loading ? (
        <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
        }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <Box
        sx={{
          backgroundColor:"white",
          width:"87vw",
          paddingInline:"1vw",
          borderRadius:"20px",
          paddingBlock:"2vh",
          height:'80.5vh',
          overflow:"hidden"
        }}
        >
          <RuleEngineSection1 data={data} />
          <RuleEngineSection2
            data={data}
            setData={setData}
            functionFetch={fetchData}
          />
        </Box>
      )}
    </Box>
  );
}
