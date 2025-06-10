  import React, { useEffect, useState , useRef } from "react";
  import { Box, CircularProgress, Typography } from "@mui/material";
  import Bg from "../Assests/RuleEngineBg.png";
  // import BlueBg from "../Assests/blueBackground.svg";
  import RuleEngineGreen from "../Assests/RuleEngineGreen.svg";
  import RuleEngineSection1 from "../Components/RuleEngine/RuleEngineSection1";
  import RuleEngineSection2 from "../Components/RuleEngine/RuleEngineSection2";
  import {useNavigate} from "react-router-dom";
  import bargadLogoTransparent from "../Assests/bargadLogoTransparent.svg";

  const b1=[
  {
    "id": 1,
    "name": "alpha_guardian_1",
    "description": "Validates email domain authenticity",
    "category": "Email",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 2,
    "name": "beta_shield_2",
    "description": "Checks phone number format",
    "category": "Phone",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 3,
    "name": "gamma_validator_3",
    "description": "Verifies address completeness",
    "category": "Address",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 4,
    "name": "delta_scanner_4",
    "description": "Detects suspicious activity patterns",
    "category": "Security",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 5,
    "name": "epsilon_filter_5",
    "description": "Validates transaction amount limits",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 6,
    "name": "zeta_monitor_6",
    "description": "Checks identity document validity",
    "category": "Identity",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 7,
    "name": "eta_processor_7",
    "description": "Ensures regulatory compliance",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 8,
    "name": "theta_checker_8",
    "description": "Validates email syntax structure",
    "category": "Email",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 9,
    "name": "iota_analyzer_9",
    "description": "Checks for duplicate submissions",
    "category": "Validation",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 10,
    "name": "kappa_detector_10",
    "description": "Verifies phone carrier information",
    "category": "Phone",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 11,
    "name": "lambda_engine_11",
    "description": "Validates postal code format",
    "category": "Address",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 12,
    "name": "mu_sentinel_12",
    "description": "Detects bot-like behavior",
    "category": "Security",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 13,
    "name": "nu_guardian_13",
    "description": "Checks transaction velocity",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 14,
    "name": "xi_validator_14",
    "description": "Verifies government ID authenticity",
    "category": "Identity",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 15,
    "name": "omicron_filter_15",
    "description": "Ensures data privacy standards",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 16,
    "name": "pi_scanner_16",
    "description": "Checks email blacklist status",
    "category": "Email",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 17,
    "name": "rho_monitor_17",
    "description": "Validates input field completeness",
    "category": "Validation",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 18,
    "name": "sigma_processor_18",
    "description": "Verifies phone number ownership",
    "category": "Phone",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 19,
    "name": "tau_checker_19",
    "description": "Checks address geolocation accuracy",
    "category": "Address",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 20,
    "name": "upsilon_analyzer_20",
    "description": "Detects unusual login patterns",
    "category": "Security",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 21,
    "name": "phi_detector_21",
    "description": "Validates transaction merchant info",
    "category": "Transaction",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 22,
    "name": "chi_engine_22",
    "description": "Checks biometric data quality",
    "category": "Identity",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 23,
    "name": "psi_sentinel_23",
    "description": "Ensures anti-money laundering compliance",
    "category": "Compliance",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 24,
    "name": "omega_guardian_24",
    "description": "Validates email delivery status",
    "category": "Email",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 25,
    "name": "nova_validator_25",
    "description": "Checks data format consistency",
    "category": "Validation",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 26,
    "name": "luna_filter_26",
    "description": "Verifies international phone codes",
    "category": "Phone",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 27,
    "name": "sol_scanner_27",
    "description": "Validates street address existence",
    "category": "Address",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 28,
    "name": "terra_monitor_28",
    "description": "Detects account takeover attempts",
    "category": "Security",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 29,
    "name": "astra_processor_29",
    "description": "Checks currency conversion rates",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 30,
    "name": "nebula_checker_30",
    "description": "Validates passport information",
    "category": "Identity",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 31,
    "name": "orion_analyzer_31",
    "description": "Ensures GDPR compliance",
    "category": "Compliance",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 32,
    "name": "phoenix_detector_32",
    "description": "Checks temporary email providers",
    "category": "Email",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 33,
    "name": "zephyr_engine_33",
    "description": "Validates required field presence",
    "category": "Validation",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 34,
    "name": "vortex_sentinel_34",
    "description": "Verifies SMS delivery capability",
    "category": "Phone",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 35,
    "name": "quasar_guardian_35",
    "description": "Checks building number validity",
    "category": "Address",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 36,
    "name": "cosmo_validator_36",
    "description": "Detects brute force attacks",
    "category": "Security",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 37,
    "name": "eclipse_filter_37",
    "description": "Validates payment method authenticity",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 38,
    "name": "stellar_scanner_38",
    "description": "Checks driver license validity",
    "category": "Identity",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 39,
    "name": "comet_monitor_39",
    "description": "Ensures KYC documentation standards",
    "category": "Compliance",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 40,
    "name": "meteor_processor_40",
    "description": "Validates email header authenticity",
    "category": "Email",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 41,
    "name": "galaxy_checker_41",
    "description": "Checks character limit compliance",
    "category": "Validation",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 42,
    "name": "planet_analyzer_42",
    "description": "Verifies mobile network operator",
    "category": "Phone",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 43,
    "name": "saturn_detector_43",
    "description": "Validates apartment unit numbers",
    "category": "Address",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 44,
    "name": "jupiter_engine_44",
    "description": "Detects session hijacking attempts",
    "category": "Security",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 45,
    "name": "mars_sentinel_45",
    "description": "Checks transaction time patterns",
    "category": "Transaction",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 46,
    "name": "venus_guardian_46",
    "description": "Validates social security format",
    "category": "Identity",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 47,
    "name": "mercury_validator_47",
    "description": "Ensures PCI DSS compliance",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 48,
    "name": "pluto_filter_48",
    "description": "Checks email reputation score",
    "category": "Email",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 49,
    "name": "neptune_scanner_49",
    "description": "Validates data type accuracy",
    "category": "Validation",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 50,
    "name": "titan_monitor_50",
    "description": "Verifies phone line type",
    "category": "Phone",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 51,
    "name": "europa_processor_51",
    "description": "Checks city name consistency",
    "category": "Address",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 52,
    "name": "io_checker_52",
    "description": "Detects credential stuffing attacks",
    "category": "Security",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 53,
    "name": "ganymede_analyzer_53",
    "description": "Validates refund eligibility",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 54,
    "name": "callisto_detector_54",
    "description": "Checks tax identification numbers",
    "category": "Identity",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 55,
    "name": "enceladus_engine_55",
    "description": "Ensures audit trail compliance",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 56,
    "name": "mimas_sentinel_56",
    "description": "Validates email bounce rates",
    "category": "Email",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 57,
    "name": "rhea_guardian_57",
    "description": "Checks input sanitization",
    "category": "Validation",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 58,
    "name": "dione_validator_58",
    "description": "Verifies number portability status",
    "category": "Phone",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 59,
    "name": "tethys_filter_59",
    "description": "Validates state abbreviations",
    "category": "Address",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 60,
    "name": "iapetus_scanner_60",
    "description": "Detects distributed attacks",
    "category": "Security",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 61,
    "name": "hyperion_monitor_61",
    "description": "Checks chargeback history",
    "category": "Transaction",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 62,
    "name": "phoebe_processor_62",
    "description": "Validates birth certificate data",
    "category": "Identity",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 63,
    "name": "miranda_checker_63",
    "description": "Ensures record retention policies",
    "category": "Compliance",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 64,
    "name": "ariel_analyzer_64",
    "description": "Checks email client compatibility",
    "category": "Email",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 65,
    "name": "umbriel_detector_65",
    "description": "Validates numerical range limits",
    "category": "Validation",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 66,
    "name": "titania_engine_66",
    "description": "Verifies carrier fraud indicators",
    "category": "Phone",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 67,
    "name": "oberon_sentinel_67",
    "description": "Checks country code validity",
    "category": "Address",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 68,
    "name": "triton_guardian_68",
    "description": "Detects API abuse patterns",
    "category": "Security",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 69,
    "name": "nereid_validator_69",
    "description": "Validates payment gateway responses",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 70,
    "name": "proteus_filter_70",
    "description": "Checks voter registration data",
    "category": "Identity",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 71,
    "name": "larissa_scanner_71",
    "description": "Ensures encryption standards",
    "category": "Compliance",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 72,
    "name": "galatea_monitor_72",
    "description": "Validates email encoding formats",
    "category": "Email",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 73,
    "name": "despina_processor_73",
    "description": "Checks special character handling",
    "category": "Validation",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 74,
    "name": "thalassa_checker_74",
    "description": "Verifies roaming capabilities",
    "category": "Phone",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 75,
    "name": "naiad_analyzer_75",
    "description": "Validates timezone consistency",
    "category": "Address",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 76,
    "name": "halimede_detector_76",
    "description": "Detects rate limiting violations",
    "category": "Security",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 77,
    "name": "neso_engine_77",
    "description": "Checks merchant category codes",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 78,
    "name": "sao_sentinel_78",
    "description": "Validates employment verification",
    "category": "Identity",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 79,
    "name": "laomedeia_guardian_79",
    "description": "Ensures data minimization principles",
    "category": "Compliance",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 80,
    "name": "psamathe_validator_80",
    "description": "Checks spam filter compatibility",
    "category": "Email",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 81,
    "name": "nyx_filter_81",
    "description": "Validates regex pattern matching",
    "category": "Validation",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 82,
    "name": "hydra_scanner_82",
    "description": "Verifies VOIP service quality",
    "category": "Phone",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 83,
    "name": "charon_monitor_83",
    "description": "Checks geocoding accuracy",
    "category": "Address",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 84,
    "name": "styx_processor_84",
    "description": "Detects injection attack attempts",
    "category": "Security",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 85,
    "name": "lethe_checker_85",
    "description": "Validates recurring payment setups",
    "category": "Transaction",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 86,
    "name": "erebus_analyzer_86",
    "description": "Checks military service records",
    "category": "Identity",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 87,
    "name": "tartarus_detector_87",
    "description": "Ensures consent management compliance",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 88,
    "name": "chaos_engine_88",
    "description": "Validates mailbox storage limits",
    "category": "Email",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 89,
    "name": "gaia_sentinel_89",
    "description": "Checks cross-field validation rules",
    "category": "Validation",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 90,
    "name": "uranus_guardian_90",
    "description": "Verifies caller ID authenticity",
    "category": "Phone",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 91,
    "name": "eros_validator_91",
    "description": "Validates delivery route optimization",
    "category": "Address",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 92,
    "name": "psyche_filter_92",
    "description": "Detects cross-site scripting attempts",
    "category": "Security",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 93,
    "name": "ceres_scanner_93",
    "description": "Checks payment processor limits",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 94,
    "name": "vesta_monitor_94",
    "description": "Validates educational credentials",
    "category": "Identity",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 95,
    "name": "pallas_processor_95",
    "description": "Ensures right to erasure compliance",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 96,
    "name": "juno_checker_96",
    "description": "Checks email thread continuity",
    "category": "Email",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 97,
    "name": "hygeia_analyzer_97",
    "description": "Validates conditional logic flows",
    "category": "Validation",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 98,
    "name": "iris_detector_98",
    "description": "Verifies emergency contact accessibility",
    "category": "Phone",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 99,
    "name": "hebe_engine_99",
    "description": "Checks neighborhood safety ratings",
    "category": "Address",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 100,
    "name": "astraea_sentinel_100",
    "description": "Detects privilege escalation attempts",
    "category": "Security",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  }
]


const b2=[
  {
    "id": 101,
    "name": "nemesis_guardian_101",
    "description": "Validates transaction authorization codes",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 102,
    "name": "themis_validator_102",
    "description": "Checks professional license validity",
    "category": "Identity",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 103,
    "name": "mnemosyne_filter_103",
    "description": "Ensures data portability standards",
    "category": "Compliance",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 104,
    "name": "tethys_scanner_104",
    "description": "Validates email attachment security",
    "category": "Email",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 105,
    "name": "oceanus_monitor_105",
    "description": "Checks business rule consistency",
    "category": "Validation",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 106,
    "name": "hyperion_processor_106",
    "description": "Verifies international calling codes",
    "category": "Phone",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 107,
    "name": "cronus_checker_107",
    "description": "Validates landmark proximity",
    "category": "Address",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 108,
    "name": "rhea_analyzer_108",
    "description": "Detects zero-day exploit attempts",
    "category": "Security",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 109,
    "name": "prometheus_detector_109",
    "description": "Checks cryptocurrency wallet validity",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 110,
    "name": "atlas_engine_110",
    "description": "Validates fingerprint quality scores",
    "category": "Identity",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 111,
    "name": "epimetheus_sentinel_111",
    "description": "Ensures cookie consent tracking",
    "category": "Compliance",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 112,
    "name": "metis_guardian_112",
    "description": "Checks email forwarding rules",
    "category": "Email",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 113,
    "name": "leto_validator_113",
    "description": "Validates form submission timing",
    "category": "Validation",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 114,
    "name": "dione_filter_114",
    "description": "Verifies text message delivery status",
    "category": "Phone",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 115,
    "name": "apollo_scanner_115",
    "description": "Checks property ownership records",
    "category": "Address",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 116,
    "name": "artemis_monitor_116",
    "description": "Detects malware in uploads",
    "category": "Security",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 117,
    "name": "hermes_processor_117",
    "description": "Validates wire transfer details",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 118,
    "name": "athena_checker_118",
    "description": "Checks passport expiration dates",
    "category": "Identity",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 119,
    "name": "aphrodite_analyzer_119",
    "description": "Ensures accessibility compliance",
    "category": "Compliance",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 120,
    "name": "ares_detector_120",
    "description": "Validates email domain reputation",
    "category": "Email",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 121,
    "name": "hephaestus_engine_121",
    "description": "Checks duplicate value prevention",
    "category": "Validation",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 122,
    "name": "poseidon_sentinel_122",
    "description": "Verifies premium rate number blocks",
    "category": "Phone",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 123,
    "name": "hades_guardian_123",
    "description": "Validates emergency service access",
    "category": "Address",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 124,
    "name": "dionysus_validator_124",
    "description": "Detects social engineering tactics",
    "category": "Security",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 125,
    "name": "demeter_filter_125",
    "description": "Checks payment dispute history",
    "category": "Transaction",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 126,
    "name": "hestia_scanner_126",
    "description": "Validates medical record accuracy",
    "category": "Identity",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 127,
    "name": "persephone_monitor_127",
    "description": "Ensures data retention limits",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 128,
    "name": "hecate_processor_128",
    "description": "Checks email list subscription status",
    "category": "Email",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 129,
    "name": "pan_checker_129",
    "description": "Validates workflow state transitions",
    "category": "Validation",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 130,
    "name": "janus_analyzer_130",
    "description": "Verifies call recording compliance",
    "category": "Phone",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 131,
    "name": "morpheus_detector_131",
    "description": "Checks mailing address deliverability",
    "category": "Address",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 132,
    "name": "hypnos_engine_132",
    "description": "Detects advanced persistent threats",
    "category": "Security",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 133,
    "name": "thanatos_sentinel_133",
    "description": "Validates escrow account details",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 134,
    "name": "nike_guardian_134",
    "description": "Checks criminal background records",
    "category": "Identity",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 135,
    "name": "iris_validator_135",
    "description": "Ensures cross-border data compliance",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 136,
    "name": "eos_filter_136",
    "description": "Validates email signature authenticity",
    "category": "Email",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 137,
    "name": "selene_scanner_137",
    "description": "Checks mandatory field completion",
    "category": "Validation",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 138,
    "name": "helios_monitor_138",
    "description": "Verifies phone number geo-location",
    "category": "Phone",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 139,
    "name": "nyx_processor_139",
    "description": "Validates rural route addressing",
    "category": "Address",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 140,
    "name": "erebus_checker_140",
    "description": "Detects insider threat indicators",
    "category": "Security",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 141,
    "name": "chronos_analyzer_141",
    "description": "Checks micro-payment aggregation",
    "category": "Transaction",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 142,
    "name": "aether_detector_142",
    "description": "Validates insurance policy numbers",
    "category": "Identity",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 143,
    "name": "hemera_engine_143",
    "description": "Ensures incident response protocols",
    "category": "Compliance",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 144,
    "name": "tartarus_sentinel_144",
    "description": "Checks email spam score thresholds",
    "category": "Email",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 145,
    "name": "chaos_guardian_145",
    "description": "Validates cascading deletion rules",
    "category": "Validation",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 146,
    "name": "gaia_validator_146",
    "description": "Verifies voice biometric patterns",
    "category": "Phone",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 147,
    "name": "pontus_filter_147",
    "description": "Checks postal service coverage",
    "category": "Address",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 148,
    "name": "ourea_scanner_148",
    "description": "Detects behavioral anomaly patterns",
    "category": "Security",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 149,
    "name": "nesoi_monitor_149",
    "description": "Validates loyalty program points",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 150,
    "name": "daimones_processor_150",
    "description": "Checks academic transcript validity",
    "category": "Identity",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 151,
    "name": "gigantes_checker_151",
    "description": "Ensures third-party audit compliance",
    "category": "Compliance",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 152,
    "name": "hecatoncheires_analyzer_152",
    "description": "Validates email delivery optimization",
    "category": "Email",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 153,
    "name": "cyclopes_detector_153",
    "description": "Checks database constraint violations",
    "category": "Validation",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 154,
    "name": "sphinx_engine_154",
    "description": "Verifies call quality metrics",
    "category": "Phone",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 155,
    "name": "chimera_sentinel_155",
    "description": "Validates residential zoning codes",
    "category": "Address",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 156,
    "name": "hydra_guardian_156",
    "description": "Detects machine learning model drift",
    "category": "Security",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 157,
    "name": "cerberus_validator_157",
    "description": "Checks installment payment schedules",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 158,
    "name": "pegasus_filter_158",
    "description": "Validates professional certifications",
    "category": "Identity",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 159,
    "name": "phoenix_scanner_159",
    "description": "Ensures business continuity planning",
    "category": "Compliance",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 160,
    "name": "griffin_monitor_160",
    "description": "Checks email routing efficiency",
    "category": "Email",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 161,
    "name": "manticore_processor_161",
    "description": "Validates concurrent user limits",
    "category": "Validation",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 162,
    "name": "minotaur_checker_162",
    "description": "Verifies emergency broadcast capability",
    "category": "Phone",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 163,
    "name": "centaur_analyzer_163",
    "description": "Checks census tract boundaries",
    "category": "Address",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 164,
    "name": "gorgon_detector_164",
    "description": "Detects privilege abuse patterns",
    "category": "Security",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 165,
    "name": "harpy_engine_165",
    "description": "Validates foreign exchange rates",
    "category": "Transaction",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 166,
    "name": "siren_sentinel_166",
    "description": "Checks biometric template quality",
    "category": "Identity",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 167,
    "name": "fury_guardian_167",
    "description": "Ensures vulnerability management",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 168,
    "name": "muse_validator_168",
    "description": "Validates email personalization rules",
    "category": "Email",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 169,
    "name": "grace_filter_169",
    "description": "Checks error handling robustness",
    "category": "Validation",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 170,
    "name": "fate_scanner_170",
    "description": "Verifies toll-free number ownership",
    "category": "Phone",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 171,
    "name": "nymph_monitor_171",
    "description": "Validates metropolitan area codes",
    "category": "Address",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 172,
    "name": "dryad_processor_172",
    "description": "Detects anomalous access patterns",
    "category": "Security",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 173,
    "name": "naiad_checker_173",
    "description": "Checks digital signature validity",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 174,
    "name": "oread_analyzer_174",
    "description": "Validates immigration status records",
    "category": "Identity",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 175,
    "name": "nereid_detector_175",
    "description": "Ensures penetration testing protocols",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 176,
    "name": "oceanid_engine_176",
    "description": "Checks email template compliance",
    "category": "Email",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 177,
    "name": "potamid_sentinel_177",
    "description": "Validates performance benchmarks",
    "category": "Validation",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 178,
    "name": "aurae_guardian_178",
    "description": "Verifies conference call capacity",
    "category": "Phone",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 179,
    "name": "nephele_validator_179",
    "description": "Checks flood zone classifications",
    "category": "Address",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 180,
    "name": "pleiad_filter_180",
    "description": "Detects adversarial AI attacks",
    "category": "Security",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 181,
    "name": "hyad_scanner_181",
    "description": "Validates smart contract execution",
    "category": "Transaction",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 182,
    "name": "asterope_monitor_182",
    "description": "Checks DNA sample authenticity",
    "category": "Identity",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 183,
    "name": "celaeno_processor_183",
    "description": "Ensures cloud security standards",
    "category": "Compliance",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 184,
    "name": "electra_checker_184",
    "description": "Validates email server configurations",
    "category": "Email",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 185,
    "name": "maia_analyzer_185",
    "description": "Checks load balancing effectiveness",
    "category": "Validation",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 186,
    "name": "merope_detector_186",
    "description": "Verifies satellite phone connectivity",
    "category": "Phone",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 187,
    "name": "taygeta_engine_187",
    "description": "Validates geographic boundaries",
    "category": "Address",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 188,
    "name": "alcyone_sentinel_188",
    "description": "Detects quantum computing threats",
    "category": "Security",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 189,
    "name": "sterope_guardian_189",
    "description": "Checks automated clearing house rules",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 190,
    "name": "andromeda_validator_190",
    "description": "Validates retinal scan patterns",
    "category": "Identity",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 191,
    "name": "cassiopeia_filter_191",
    "description": "Ensures supply chain transparency",
    "category": "Compliance",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 192,
    "name": "perseus_scanner_192",
    "description": "Checks email marketing compliance",
    "category": "Email",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 193,
    "name": "orion_monitor_193",
    "description": "Validates timeout handling mechanisms",
    "category": "Validation",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 194,
    "name": "ursa_processor_194",
    "description": "Verifies emergency response protocols",
    "category": "Phone",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 195,
    "name": "draco_checker_195",
    "description": "Checks utility service availability",
    "category": "Address",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 196,
    "name": "cygnus_analyzer_196",
    "description": "Detects deepfake content",
    "category": "Security",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 197,
    "name": "aquila_detector_197",
    "description": "Validates peer-to-peer transactions",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 198,
    "name": "lyra_engine_198",
    "description": "Checks health record privacy",
    "category": "Identity",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 199,
    "name": "vulpecula_sentinel_199",
    "description": "Ensures environmental compliance",
    "category": "Compliance",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 200,
    "name": "sagitta_guardian_200",
    "description": "Validates email archival policies",
    "category": "Email",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  }
]


const b3=[
  {
    "id": 201,
    "name": "delphinus_validator_201",
    "description": "Checks retry mechanism efficiency",
    "category": "Validation",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 202,
    "name": "equuleus_filter_202",
    "description": "Verifies caller authentication systems",
    "category": "Phone",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 203,
    "name": "lepus_scanner_203",
    "description": "Validates school district boundaries",
    "category": "Address",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 204,
    "name": "corona_monitor_204",
    "description": "Detects sandbox evasion techniques",
    "category": "Security",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 205,
    "name": "crater_processor_205",
    "description": "Checks payment tokenization validity",
    "category": "Transaction",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 206,
    "name": "sextans_checker_206",
    "description": "Validates DNA sequencing accuracy",
    "category": "Identity",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 207,
    "name": "antlia_analyzer_207",
    "description": "Ensures SOX compliance reporting",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": true,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 208,
    "name": "pyxis_detector_208",
    "description": "Checks email encryption standards",
    "category": "Email",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 209,
    "name": "volans_engine_209",
    "description": "Validates API rate limiting",
    "category": "Validation",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 210,
    "name": "carina_sentinel_210",
    "description": "Verifies premium SMS blocking",
    "category": "Phone",
    "weightage": 0,
    "isCustom": true,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 211,
    "name": "vela_guardian_211",
    "description": "Checks historic preservation zones",
    "category": "Address",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 212,
    "name": "puppis_validator_212",
    "description": "Detects AI-generated fraud patterns",
    "category": "Security",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 213,
    "name": "argo_filter_213",
    "description": "Validates cross-border remittances",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 214,
    "name": "pictor_scanner_214",
    "description": "Checks iris scan quality metrics",
    "category": "Identity",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 215,
    "name": "dorado_monitor_215",
    "description": "Ensures HIPAA privacy safeguards",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 216,
    "name": "reticulum_processor_216",
    "description": "Validates email unsubscribe mechanisms",
    "category": "Email",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 217,
    "name": "horologium_checker_217",
    "description": "Checks session timeout policies",
    "category": "Validation",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 218,
    "name": "eridanus_analyzer_218",
    "description": "Verifies call forwarding restrictions",
    "category": "Phone",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 219,
    "name": "fornax_detector_219",
    "description": "Validates transportation accessibility",
    "category": "Address",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 220,
    "name": "sculptor_engine_220",
    "description": "Detects polymorphic malware",
    "category": "Security",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 221,
    "name": "phoenix_sentinel_221",
    "description": "Checks digital wallet authenticity",
    "category": "Transaction",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 222,
    "name": "grus_guardian_222",
    "description": "Validates organ donor registration",
    "category": "Identity",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 223,
    "name": "piscis_validator_223",
    "description": "Ensures ethical AI guidelines",
    "category": "Compliance",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 224,
    "name": "indus_filter_224",
    "description": "Checks email calendar integration",
    "category": "Email",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 225,
    "name": "tucana_scanner_225",
    "description": "Validates input sanitization rules",
    "category": "Validation",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 226,
    "name": "octans_monitor_226",
    "description": "Verifies Wi-Fi calling capability",
    "category": "Phone",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 227,
    "name": "hydrus_processor_227",
    "description": "Checks environmental hazard zones",
    "category": "Address",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 228,
    "name": "mensa_checker_228",
    "description": "Detects social media manipulation",
    "category": "Security",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 229,
    "name": "chamaeleon_analyzer_229",
    "description": "Validates blockchain transaction integrity",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 230,
    "name": "apus_detector_230",
    "description": "Checks facial recognition accuracy",
    "category": "Identity",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 231,
    "name": "musca_engine_231",
    "description": "Ensures carbon footprint reporting",
    "category": "Compliance",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 232,
    "name": "circinus_sentinel_232",
    "description": "Validates email thread security",
    "category": "Email",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 233,
    "name": "triangulum_guardian_233",
    "description": "Checks data validation pipelines",
    "category": "Validation",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 234,
    "name": "norma_validator_234",
    "description": "Verifies call center compliance",
    "category": "Phone",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 235,
    "name": "ara_filter_235",
    "description": "Validates parking restrictions",
    "category": "Address",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 236,
    "name": "corona_scanner_236",
    "description": "Detects supply chain attacks",
    "category": "Security",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 237,
    "name": "telescopium_monitor_237",
    "description": "Checks microtransaction limits",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 238,
    "name": "microscopium_processor_238",
    "description": "Validates genetic marker analysis",
    "category": "Identity",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 239,
    "name": "sagittarius_checker_239",
    "description": "Ensures ESG reporting standards",
    "category": "Compliance",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 240,
    "name": "capricornus_analyzer_240",
    "description": "Checks email deliverability scores",
    "category": "Email",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 241,
    "name": "aquarius_detector_241",
    "description": "Validates schema evolution compatibility",
    "category": "Validation",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 242,
    "name": "pisces_engine_242",
    "description": "Verifies international roaming costs",
    "category": "Phone",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 243,
    "name": "aries_sentinel_243",
    "description": "Checks crime statistics correlation",
    "category": "Address",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 244,
    "name": "taurus_guardian_244",
    "description": "Detects insider trading patterns",
    "category": "Security",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 245,
    "name": "gemini_validator_245",
    "description": "Validates atomic transaction rollbacks",
    "category": "Transaction",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 246,
    "name": "cancer_filter_246",
    "description": "Checks retinal vein patterns",
    "category": "Identity",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 247,
    "name": "leo_scanner_247",
    "description": "Ensures whistleblower protection",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 248,
    "name": "virgo_monitor_248",
    "description": "Validates email quarantine policies",
    "category": "Email",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 249,
    "name": "libra_processor_249",
    "description": "Checks recursive validation limits",
    "category": "Validation",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 250,
    "name": "scorpius_checker_250",
    "description": "Verifies emergency contact protocols",
    "category": "Phone",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 251,
    "name": "ophiuchus_analyzer_251",
    "description": "Validates fire safety compliance",
    "category": "Address",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 252,
    "name": "serpens_detector_252",
    "description": "Detects steganographic content",
    "category": "Security",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 253,
    "name": "hercules_engine_253",
    "description": "Checks payment card tokenization",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 254,
    "name": "lyra_sentinel_254",
    "description": "Validates palm print recognition",
    "category": "Identity",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 255,
    "name": "aquila_guardian_255",
    "description": "Ensures fair lending practices",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 256,
    "name": "delphinus_validator_256",
    "description": "Checks email content filtering",
    "category": "Email",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 257,
    "name": "equuleus_filter_257",
    "description": "Validates dependency injection safety",
    "category": "Validation",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 258,
    "name": "pegasus_scanner_258",
    "description": "Verifies voice mail transcription",
    "category": "Phone",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 259,
    "name": "andromeda_monitor_259",
    "description": "Checks demographic data accuracy",
    "category": "Address",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 260,
    "name": "triangulum_processor_260",
    "description": "Detects cryptojacking attempts",
    "category": "Security",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 261,
    "name": "perseus_checker_261",
    "description": "Validates escrow release conditions",
    "category": "Transaction",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 262,
    "name": "auriga_analyzer_262",
    "description": "Checks dental record matching",
    "category": "Identity",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 263,
    "name": "taurus_detector_263",
    "description": "Ensures workplace safety standards",
    "category": "Compliance",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 264,
    "name": "gemini_engine_264",
    "description": "Validates email authentication protocols",
    "category": "Email",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 265,
    "name": "cancer_sentinel_265",
    "description": "Checks circuit breaker patterns",
    "category": "Validation",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 266,
    "name": "leo_guardian_266",
    "description": "Verifies call quality monitoring",
    "category": "Phone",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 267,
    "name": "virgo_validator_267",
    "description": "Validates housing density limits",
    "category": "Address",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 268,
    "name": "libra_filter_268",
    "description": "Detects side-channel attacks",
    "category": "Security",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 269,
    "name": "scorpius_scanner_269",
    "description": "Checks payment reconciliation accuracy",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 270,
    "name": "sagittarius_monitor_270",
    "description": "Validates signature dynamics",
    "category": "Identity",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 271,
    "name": "capricornus_processor_271",
    "description": "Ensures trade secret protection",
    "category": "Compliance",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 272,
    "name": "aquarius_checker_272",
    "description": "Checks email phishing indicators",
    "category": "Email",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 273,
    "name": "pisces_analyzer_273",
    "description": "Validates distributed system consistency",
    "category": "Validation",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 274,
    "name": "cetus_detector_274",
    "description": "Verifies call recording consent",
    "category": "Phone",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 275,
    "name": "orion_engine_275",
    "description": "Checks zoning variance compliance",
    "category": "Address",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 276,
    "name": "eridanus_sentinel_276",
    "description": "Detects firmware tampering",
    "category": "Security",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 277,
    "name": "lepus_guardian_277",
    "description": "Validates payment gateway redundancy",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 278,
    "name": "canis_validator_278",
    "description": "Checks keystroke dynamics",
    "category": "Identity",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 279,
    "name": "monoceros_filter_279",
    "description": "Ensures open source license compliance",
    "category": "Compliance",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 280,
    "name": "gemini_scanner_280",
    "description": "Validates email backup strategies",
    "category": "Email",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 281,
    "name": "lynx_monitor_281",
    "description": "Checks graceful degradation handling",
    "category": "Validation",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 282,
    "name": "ursa_processor_282",
    "description": "Verifies emergency alert broadcasting",
    "category": "Phone",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 283,
    "name": "bootes_checker_283",
    "description": "Validates tax assessment accuracy",
    "category": "Address",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 284,
    "name": "corona_analyzer_284",
    "description": "Detects memory corruption exploits",
    "category": "Security",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 285,
    "name": "draco_detector_285",
    "description": "Checks transaction fee optimization",
    "category": "Transaction",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 286,
    "name": "cygnus_engine_286",
    "description": "Validates gait recognition patterns",
    "category": "Identity",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 287,
    "name": "lacerta_sentinel_287",
    "description": "Ensures algorithmic transparency",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 288,
    "name": "cepheus_guardian_288",
    "description": "Checks email header spoofing",
    "category": "Email",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 289,
    "name": "cassiopeia_validator_289",
    "description": "Validates event sourcing integrity",
    "category": "Validation",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 290,
    "name": "andromeda_filter_290",
    "description": "Verifies telecommunications fraud detection",
    "category": "Phone",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 291,
    "name": "perseus_scanner_291",
    "description": "Checks municipal boundary accuracy",
    "category": "Address",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 292,
    "name": "triangulum_monitor_292",
    "description": "Detects rootkit installations",
    "category": "Security",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 293,
    "name": "aries_processor_293",
    "description": "Validates payment splitting algorithms",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 294,
    "name": "cetus_checker_294",
    "description": "Checks ear shape biometric matching",
    "category": "Identity",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 295,
    "name": "sculptor_analyzer_295",
    "description": "Ensures conflict of interest disclosure",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 296,
    "name": "fornax_detector_296",
    "description": "Validates email contact list hygiene",
    "category": "Email",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 297,
    "name": "horologium_engine_297",
    "description": "Checks batch processing limits",
    "category": "Validation",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 298,
    "name": "reticulum_sentinel_298",
    "description": "Verifies network quality indicators",
    "category": "Phone",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 299,
    "name": "dorado_guardian_299",
    "description": "Validates property tax assessments",
    "category": "Address",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 300,
    "name": "pictor_validator_300",
    "description": "Detects timing correlation attacks",
    "category": "Security",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  }
]

const b4=[
  {
    "id": 301,
    "name": "vela_filter_301",
    "description": "Validates tokenized payment security",
    "category": "Transaction",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 302,
    "name": "puppis_scanner_302",
    "description": "Checks fingerprint minutiae quality",
    "category": "Identity",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 303,
    "name": "argo_monitor_303",
    "description": "Ensures regulatory sandboxing",
    "category": "Compliance",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 304,
    "name": "malus_processor_304",
    "description": "Validates email quota management",
    "category": "Email",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 305,
    "name": "crater_checker_305",
    "description": "Checks parallel processing safety",
    "category": "Validation",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 306,
    "name": "sextans_analyzer_306",
    "description": "Verifies voice over IP quality",
    "category": "Phone",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 307,
    "name": "antlia_detector_307",
    "description": "Validates flood insurance requirements",
    "category": "Address",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 308,
    "name": "pyxis_engine_308",
    "description": "Detects social media scraping",
    "category": "Security",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 309,
    "name": "volans_sentinel_309",
    "description": "Checks automated payment scheduling",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 310,
    "name": "carina_guardian_310",
    "description": "Validates bone density scans",
    "category": "Identity",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 311,
    "name": "centaurus_validator_311",
    "description": "Ensures customer due diligence",
    "category": "Compliance",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 312,
    "name": "lupus_filter_312",
    "description": "Checks email newsletter compliance",
    "category": "Email",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 313,
    "name": "crux_scanner_313",
    "description": "Validates asynchronous processing",
    "category": "Validation",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 314,
    "name": "musca_monitor_314",
    "description": "Verifies call park functionality",
    "category": "Phone",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 315,
    "name": "circinus_processor_315",
    "description": "Checks seismic activity zones",
    "category": "Address",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 316,
    "name": "triangulum_checker_316",
    "description": "Detects command injection attempts",
    "category": "Security",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 317,
    "name": "norma_analyzer_317",
    "description": "Validates subscription billing cycles",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 318,
    "name": "ara_detector_318",
    "description": "Checks genetic ancestry matching",
    "category": "Identity",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 319,
    "name": "corona_engine_319",
    "description": "Ensures market manipulation prevention",
    "category": "Compliance",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 320,
    "name": "telescopium_sentinel_320",
    "description": "Validates email deliverability testing",
    "category": "Email",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 321,
    "name": "microscopium_guardian_321",
    "description": "Checks queue management efficiency",
    "category": "Validation",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 322,
    "name": "indus_validator_322",
    "description": "Verifies cellular network coverage",
    "category": "Phone",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 323,
    "name": "octans_filter_323",
    "description": "Validates utility meter readings",
    "category": "Address",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 324,
    "name": "tucana_scanner_324",
    "description": "Detects cryptocurrency mining malware",
    "category": "Security",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 325,
    "name": "piscis_monitor_325",
    "description": "Checks payment dispute resolution",
    "category": "Transaction",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 326,
    "name": "grus_processor_326",
    "description": "Validates blood type verification",
    "category": "Identity",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 327,
    "name": "phoenix_checker_327",
    "description": "Ensures beneficial ownership disclosure",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 328,
    "name": "fornax_analyzer_328",
    "description": "Checks email open rate optimization",
    "category": "Email",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 329,
    "name": "sculptor_detector_329",
    "description": "Validates microservice communication",
    "category": "Validation",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 330,
    "name": "horologium_engine_330",
    "description": "Verifies call analytics accuracy",
    "category": "Phone",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 331,
    "name": "eridanus_sentinel_331",
    "description": "Checks demographic data privacy",
    "category": "Address",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 332,
    "name": "reticulum_guardian_332",
    "description": "Detects GPS spoofing attacks",
    "category": "Security",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 333,
    "name": "dorado_validator_333",
    "description": "Validates cash advance limits",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 334,
    "name": "pictor_filter_334",
    "description": "Checks biometric template encryption",
    "category": "Identity",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 335,
    "name": "volans_scanner_335",
    "description": "Ensures board diversity requirements",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 336,
    "name": "carina_monitor_336",
    "description": "Validates email subject line testing",
    "category": "Email",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 337,
    "name": "vela_processor_337",
    "description": "Checks failover mechanism testing",
    "category": "Validation",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 338,
    "name": "puppis_checker_338",
    "description": "Verifies call encryption standards",
    "category": "Phone",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 339,
    "name": "argo_analyzer_339",
    "description": "Validates building code compliance",
    "category": "Address",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 340,
    "name": "pyxis_detector_340",
    "description": "Detects RFID skimming attempts",
    "category": "Security",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 341,
    "name": "antlia_engine_341",
    "description": "Checks payment processor redundancy",
    "category": "Transaction",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 342,
    "name": "sextans_sentinel_342",
    "description": "Validates organ transplant matching",
    "category": "Identity",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 343,
    "name": "crater_guardian_343",
    "description": "Ensures climate risk disclosure",
    "category": "Compliance",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 344,
    "name": "malus_validator_344",
    "description": "Checks email reputation monitoring",
    "category": "Email",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 345,
    "name": "corona_filter_345",
    "description": "Validates message queue ordering",
    "category": "Validation",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 346,
    "name": "telescopium_scanner_346",
    "description": "Verifies caller ID spoofing protection",
    "category": "Phone",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 347,
    "name": "microscopium_monitor_347",
    "description": "Checks property title authenticity",
    "category": "Address",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 348,
    "name": "indus_processor_348",
    "description": "Detects shoulder surfing attacks",
    "category": "Security",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 349,
    "name": "octans_checker_349",
    "description": "Validates payment risk scoring",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 350,
    "name": "tucana_analyzer_350",
    "description": "Checks DNA methylation patterns",
    "category": "Identity",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 351,
    "name": "piscis_detector_351",
    "description": "Ensures human rights compliance",
    "category": "Compliance",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 352,
    "name": "grus_engine_352",
    "description": "Validates email A/B testing results",
    "category": "Email",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 353,
    "name": "phoenix_sentinel_353",
    "description": "Checks distributed lock mechanisms",
    "category": "Validation",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 354,
    "name": "fornax_guardian_354",
    "description": "Verifies emergency response compliance",
    "category": "Phone",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 355,
    "name": "sculptor_validator_355",
    "description": "Validates historical landmark status",
    "category": "Address",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 356,
    "name": "horologium_filter_356",
    "description": "Detects fileless malware attacks",
    "category": "Security",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 357,
    "name": "eridanus_scanner_357",
    "description": "Checks digital currency regulations",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 358,
    "name": "reticulum_monitor_358",
    "description": "Validates polygraph test accuracy",
    "category": "Identity",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 359,
    "name": "dorado_processor_359",
    "description": "Ensures pension fund governance",
    "category": "Compliance",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 360,
    "name": "pictor_checker_360",
    "description": "Validates email list segmentation",
    "category": "Email",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 361,
    "name": "volans_analyzer_361",
    "description": "Checks cache invalidation strategies",
    "category": "Validation",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 362,
    "name": "carina_detector_362",
    "description": "Verifies robocall blocking effectiveness",
    "category": "Phone",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 363,
    "name": "vela_engine_363",
    "description": "Validates environmental impact zones",
    "category": "Address",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 364,
    "name": "puppis_sentinel_364",
    "description": "Detects machine learning poisoning",
    "category": "Security",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 365,
    "name": "argo_guardian_365",
    "description": "Checks payment tokenization standards",
    "category": "Transaction",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 366,
    "name": "pyxis_validator_366",
    "description": "Validates tissue sample preservation",
    "category": "Identity",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 367,
    "name": "antlia_filter_367",
    "description": "Ensures supply chain ethics",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 368,
    "name": "sextans_scanner_368",
    "description": "Checks email click-through rates",
    "category": "Email",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 369,
    "name": "crater_monitor_369",
    "description": "Validates consensus algorithm safety",
    "category": "Validation",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 370,
    "name": "malus_processor_370",
    "description": "Verifies call transfer protocols",
    "category": "Phone",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 371,
    "name": "corona_checker_371",
    "description": "Validates air quality monitoring",
    "category": "Address",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 372,
    "name": "telescopium_analyzer_372",
    "description": "Detects USB-based attacks",
    "category": "Security",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 373,
    "name": "microscopium_detector_373",
    "description": "Checks high-frequency trading limits",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 374,
    "name": "indus_engine_374",
    "description": "Validates retinal vessel mapping",
    "category": "Identity",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 375,
    "name": "octans_sentinel_375",
    "description": "Ensures data sovereignty compliance",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 376,
    "name": "tucana_guardian_376",
    "description": "Validates email preheader optimization",
    "category": "Email",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 377,
    "name": "piscis_validator_377",
    "description": "Checks event stream processing",
    "category": "Validation",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 378,
    "name": "grus_filter_378",
    "description": "Verifies voicemail-to-text accuracy",
    "category": "Phone",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 379,
    "name": "phoenix_scanner_379",
    "description": "Validates noise pollution levels",
    "category": "Address",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 380,
    "name": "fornax_monitor_380",
    "description": "Detects IoT device hijacking",
    "category": "Security",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 381,
    "name": "sculptor_processor_381",
    "description": "Checks payment fraud scoring",
    "category": "Transaction",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 382,
    "name": "horologium_checker_382",
    "description": "Validates cardiac rhythm analysis",
    "category": "Identity",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 383,
    "name": "eridanus_analyzer_383",
    "description": "Ensures digital accessibility standards",
    "category": "Compliance",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 384,
    "name": "reticulum_detector_384",
    "description": "Checks email engagement scoring",
    "category": "Email",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 385,
    "name": "dorado_engine_385",
    "description": "Validates horizontal scaling patterns",
    "category": "Validation",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 386,
    "name": "pictor_sentinel_386",
    "description": "Verifies conference bridge security",
    "category": "Phone",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 387,
    "name": "volans_guardian_387",
    "description": "Validates transportation corridor planning",
    "category": "Address",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 388,
    "name": "carina_validator_388",
    "description": "Detects deep packet inspection bypass",
    "category": "Security",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 389,
    "name": "vela_filter_389",
    "description": "Checks smart contract gas optimization",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 390,
    "name": "puppis_scanner_390",
    "description": "Validates pupil dilation patterns",
    "category": "Identity",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 391,
    "name": "argo_monitor_391",
    "description": "Ensures executive compensation disclosure",
    "category": "Compliance",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 392,
    "name": "pyxis_processor_392",
    "description": "Validates email marketing automation",
    "category": "Email",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 393,
    "name": "antlia_checker_393",
    "description": "Checks eventual consistency models",
    "category": "Validation",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 394,
    "name": "sextans_analyzer_394",
    "description": "Verifies call routing optimization",
    "category": "Phone",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 395,
    "name": "crater_detector_395",
    "description": "Validates wildfire risk assessment",
    "category": "Address",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 396,
    "name": "malus_engine_396",
    "description": "Detects hardware implant attacks",
    "category": "Security",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 397,
    "name": "corona_sentinel_397",
    "description": "Checks payment processing latency",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 398,
    "name": "telescopium_guardian_398",
    "description": "Validates brain wave pattern analysis",
    "category": "Identity",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 399,
    "name": "microscopium_validator_399",
    "description": "Ensures artificial intelligence ethics",
    "category": "Compliance",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 400,
    "name": "indus_filter_400",
    "description": "Validates email performance analytics",
    "category": "Email",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 401,
    "name": "octans_scanner_401",
    "description": "Checks serverless function timeouts",
    "category": "Validation",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 402,
    "name": "tucana_monitor_402",
    "description": "Verifies call center quality metrics",
    "category": "Phone",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 403,
    "name": "piscis_processor_403",
    "description": "Validates soil contamination levels",
    "category": "Address",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 404,
    "name": "grus_checker_404",
    "description": "Detects biometric spoofing attempts",
    "category": "Security",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 405,
    "name": "phoenix_analyzer_405",
    "description": "Checks automated trading compliance",
    "category": "Transaction",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 406,
    "name": "fornax_detector_406",
    "description": "Validates muscle memory biometrics",
    "category": "Identity",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 407,
    "name": "sculptor_engine_407",
    "description": "Ensures blockchain governance protocols",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 408,
    "name": "horologium_sentinel_408",
    "description": "Validates email send time optimization",
    "category": "Email",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 409,
    "name": "eridanus_guardian_409",
    "description": "Checks container orchestration security",
    "category": "Validation",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 410,
    "name": "reticulum_validator_410",
    "description": "Verifies voice stress analysis",
    "category": "Phone",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 411,
    "name": "dorado_filter_411",
    "description": "Validates watershed protection zones",
    "category": "Address",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 412,
    "name": "pictor_scanner_412",
    "description": "Detects quantum computer threats",
    "category": "Security",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 413,
    "name": "volans_monitor_413",
    "description": "Checks payment card network routing",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 414,
    "name": "carina_processor_414",
    "description": "Validates sleep pattern biometrics",
    "category": "Identity",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 415,
    "name": "vela_checker_415",
    "description": "Ensures quantum encryption standards",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 416,
    "name": "puppis_analyzer_416",
    "description": "Validates email spam trap detection",
    "category": "Email",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 417,
    "name": "argo_detector_417",
    "description": "Checks API gateway rate limiting",
    "category": "Validation",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 418,
    "name": "pyxis_engine_418",
    "description": "Verifies call sentiment analysis",
    "category": "Phone",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 419,
    "name": "antlia_sentinel_419",
    "description": "Validates brownfield redevelopment",
    "category": "Address",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 420,
    "name": "sextans_guardian_420",
    "description": "Detects neural network backdoors",
    "category": "Security",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 421,
    "name": "crater_validator_421",
    "description": "Checks real-time payment validation",
    "category": "Transaction",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 422,
    "name": "malus_filter_422",
    "description": "Validates tooth wear pattern analysis",
    "category": "Identity",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 423,
    "name": "corona_scanner_423",
    "description": "Ensures space technology regulations",
    "category": "Compliance",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 424,
    "name": "telescopium_monitor_424",
    "description": "Validates email accessibility compliance",
    "category": "Email",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 425,
    "name": "microscopium_processor_425",
    "description": "Checks edge computing reliability",
    "category": "Validation",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 426,
    "name": "indus_checker_426",
    "description": "Verifies emergency notification systems",
    "category": "Phone",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 427,
    "name": "octans_analyzer_427",
    "description": "Validates coastal erosion modeling",
    "category": "Address",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 428,
    "name": "tucana_detector_428",
    "description": "Detects supply chain vulnerabilities",
    "category": "Security",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 429,
    "name": "piscis_engine_429",
    "description": "Checks cryptocurrency compliance monitoring",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 430,
    "name": "grus_sentinel_430",
    "description": "Validates behavioral biometric drift",
    "category": "Identity",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 431,
    "name": "phoenix_guardian_431",
    "description": "Ensures neural interface safety",
    "category": "Compliance",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 432,
    "name": "fornax_validator_432",
    "description": "Validates email domain warming",
    "category": "Email",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 433,
    "name": "sculptor_filter_433",
    "description": "Checks chaos engineering resilience",
    "category": "Validation",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 434,
    "name": "horologium_scanner_434",
    "description": "Verifies call compliance recording",
    "category": "Phone",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 435,
    "name": "eridanus_monitor_435",
    "description": "Validates urban heat island effects",
    "category": "Address",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 436,
    "name": "reticulum_processor_436",
    "description": "Detects social engineering through AI",
    "category": "Security",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 437,
    "name": "dorado_checker_437",
    "description": "Checks cross-chain transaction validity",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 438,
    "name": "pictor_analyzer_438",
    "description": "Validates thermal imaging biometrics",
    "category": "Identity",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 439,
    "name": "volans_detector_439",
    "description": "Ensures robotic process automation ethics",
    "category": "Compliance",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 440,
    "name": "carina_engine_440",
    "description": "Validates email GDPR compliance tracking",
    "category": "Email",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 441,
    "name": "vela_sentinel_441",
    "description": "Checks distributed consensus mechanisms",
    "category": "Validation",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 442,
    "name": "puppis_guardian_442",
    "description": "Verifies satellite communication protocols",
    "category": "Phone",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 443,
    "name": "argo_validator_443",
    "description": "Validates carbon credit verification",
    "category": "Address",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 444,
    "name": "pyxis_filter_444",
    "description": "Detects adversarial machine learning",
    "category": "Security",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 445,
    "name": "antlia_scanner_445",
    "description": "Checks decentralized finance protocols",
    "category": "Transaction",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 446,
    "name": "sextans_monitor_446",
    "description": "Validates heartbeat rhythm analysis",
    "category": "Identity",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 447,
    "name": "crater_processor_447",
    "description": "Ensures metaverse content moderation",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 448,
    "name": "malus_checker_448",
    "description": "Validates email campaign personalization",
    "category": "Email",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 449,
    "name": "corona_analyzer_449",
    "description": "Checks immutable data structure integrity",
    "category": "Validation",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 450,
    "name": "telescopium_detector_450",
    "description": "Verifies quantum entanglement communications",
    "category": "Phone",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 451,
    "name": "microscopium_engine_451",
    "description": "Validates smart city infrastructure",
    "category": "Address",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 452,
    "name": "indus_sentinel_452",
    "description": "Detects zero-trust architecture breaches",
    "category": "Security",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 453,
    "name": "octans_guardian_453",
    "description": "Checks non-fungible token authenticity",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 454,
    "name": "tucana_validator_454",
    "description": "Validates sweat pattern biometrics",
    "category": "Identity",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 455,
    "name": "piscis_filter_455",
    "description": "Ensures autonomous vehicle ethics",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 456,
    "name": "grus_scanner_456",
    "description": "Validates email inbox placement testing",
    "category": "Email",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 457,
    "name": "phoenix_monitor_457",
    "description": "Checks quantum-safe cryptography",
    "category": "Validation",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 458,
    "name": "fornax_processor_458",
    "description": "Verifies holographic communication quality",
    "category": "Phone",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 459,
    "name": "sculptor_checker_459",
    "description": "Validates renewable energy grid integration",
    "category": "Address",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 460,
    "name": "horologium_analyzer_460",
    "description": "Detects deepfake voice synthesis",
    "category": "Security",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 461,
    "name": "eridanus_detector_461",
    "description": "Checks central bank digital currency compliance",
    "category": "Transaction",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 462,
    "name": "reticulum_engine_462",
    "description": "Validates micro-expression analysis",
    "category": "Identity",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 463,
    "name": "dorado_sentinel_463",
    "description": "Ensures augmented reality safety standards",
    "category": "Compliance",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 464,
    "name": "pictor_guardian_464",
    "description": "Validates email machine learning optimization",
    "category": "Email",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 465,
    "name": "volans_validator_465",
    "description": "Checks self-healing system capabilities",
    "category": "Validation",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 466,
    "name": "carina_filter_466",
    "description": "Verifies neural network call routing",
    "category": "Phone",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 467,
    "name": "vela_scanner_467",
    "description": "Validates digital twin accuracy",
    "category": "Address",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 468,
    "name": "puppis_monitor_468",
    "description": "Detects quantum algorithm exploitation",
    "category": "Security",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 469,
    "name": "argo_processor_469",
    "description": "Checks programmable money protocols",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 470,
    "name": "pyxis_checker_470",
    "description": "Validates brain-computer interface security",
    "category": "Identity",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 471,
    "name": "antlia_analyzer_471",
    "description": "Ensures space commerce regulations",
    "category": "Compliance",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 472,
    "name": "sextans_detector_472",
    "description": "Validates email quantum encryption",
    "category": "Email",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 473,
    "name": "crater_engine_473",
    "description": "Checks adaptive system performance",
    "category": "Validation",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 474,
    "name": "malus_sentinel_474",
    "description": "Verifies telepresence audio quality",
    "category": "Phone",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 475,
    "name": "corona_guardian_475",
    "description": "Validates atmospheric monitoring systems",
    "category": "Address",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 476,
    "name": "telescopium_validator_476",
    "description": "Detects molecular-level security threats",
    "category": "Security",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 477,
    "name": "microscopium_filter_477",
    "description": "Checks interplanetary payment protocols",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 478,
    "name": "indus_scanner_478",
    "description": "Validates synthetic biology authentication",
    "category": "Identity",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 479,
    "name": "octans_monitor_479",
    "description": "Ensures dimensional computing ethics",
    "category": "Compliance",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 480,
    "name": "tucana_processor_480",
    "description": "Validates email holographic rendering",
    "category": "Email",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 481,
    "name": "piscis_checker_481",
    "description": "Checks multi-dimensional data validation",
    "category": "Validation",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 482,
    "name": "grus_analyzer_482",
    "description": "Verifies time-crystal communication stability",
    "category": "Phone",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 483,
    "name": "phoenix_detector_483",
    "description": "Validates quantum field fluctuation mapping",
    "category": "Address",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 484,
    "name": "fornax_engine_484",
    "description": "Detects consciousness transfer violations",
    "category": "Security",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 485,
    "name": "sculptor_sentinel_485",
    "description": "Checks temporal transaction consistency",
    "category": "Transaction",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 486,
    "name": "horologium_guardian_486",
    "description": "Validates quantum consciousness patterns",
    "category": "Identity",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 487,
    "name": "eridanus_validator_487",
    "description": "Ensures multiverse interaction protocols",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 488,
    "name": "reticulum_filter_488",
    "description": "Validates email consciousness synchronization",
    "category": "Email",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 489,
    "name": "dorado_scanner_489",
    "description": "Checks probability wave function validation",
    "category": "Validation",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 490,
    "name": "pictor_monitor_490",
    "description": "Verifies dark matter communication channels",
    "category": "Phone",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 491,
    "name": "volans_processor_491",
    "description": "Validates antimatter containment zones",
    "category": "Address",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 492,
    "name": "carina_checker_492",
    "description": "Detects reality distortion attacks",
    "category": "Security",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 493,
    "name": "vela_analyzer_493",
    "description": "Checks hyperdimensional payment routing",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 494,
    "name": "puppis_detector_494",
    "description": "Validates soul signature authentication",
    "category": "Identity",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 495,
    "name": "argo_engine_495",
    "description": "Ensures cosmic justice protocols",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 496,
    "name": "pyxis_sentinel_496",
    "description": "Validates email transcendence delivery",
    "category": "Email",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 497,
    "name": "antlia_guardian_497",
    "description": "Checks infinite loop prevention mechanisms",
    "category": "Validation",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 498,
    "name": "sextans_validator_498",
    "description": "Verifies telepathic communication security",
    "category": "Phone",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 499,
    "name": "crater_filter_499",
    "description": "Validates astral projection coordinates",
    "category": "Address",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 500,
    "name": "malus_scanner_500",
    "description": "Detects entropy manipulation threats",
    "category": "Security",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  }
]


const b5=[
  {
    "id": 501,
    "name": "corona_monitor_501",
    "description": "Validates quantum consciousness transfer protocols",
    "category": "Transaction",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 502,
    "name": "telescopium_processor_502",
    "description": "Checks multi-dimensional biometric scanning",
    "category": "Identity",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 503,
    "name": "microscopium_checker_503",
    "description": "Ensures interdimensional trade agreements",
    "category": "Compliance",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 504,
    "name": "indus_analyzer_504",
    "description": "Validates temporal email delivery systems",
    "category": "Email",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 505,
    "name": "octans_detector_505",
    "description": "Checks parallel universe validation rules",
    "category": "Validation",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 506,
    "name": "tucana_engine_506",
    "description": "Verifies quantum entangled communication networks",
    "category": "Phone",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 507,
    "name": "piscis_sentinel_507",
    "description": "Validates reality anchor point stability",
    "category": "Address",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 508,
    "name": "grus_guardian_508",
    "description": "Detects consciousness hacking attempts",
    "category": "Security",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 509,
    "name": "phoenix_validator_509",
    "description": "Checks temporal payment processing",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 510,
    "name": "fornax_filter_510",
    "description": "Validates soul contract authenticity",
    "category": "Identity",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 511,
    "name": "sculptor_scanner_511",
    "description": "Ensures dimensional barrier integrity",
    "category": "Compliance",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 512,
    "name": "horologium_monitor_512",
    "description": "Checks quantum email encryption protocols",
    "category": "Email",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 513,
    "name": "eridanus_processor_513",
    "description": "Validates multiverse consistency checks",
    "category": "Validation",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 514,
    "name": "reticulum_checker_514",
    "description": "Verifies astral plane communication quality",
    "category": "Phone",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 515,
    "name": "dorado_analyzer_515",
    "description": "Checks dimensional coordinate accuracy",
    "category": "Address",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 516,
    "name": "pictor_detector_516",
    "description": "Detects time paradox vulnerabilities",
    "category": "Security",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 517,
    "name": "volans_engine_517",
    "description": "Validates quantum currency exchange rates",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 518,
    "name": "carina_sentinel_518",
    "description": "Checks ethereal body authentication",
    "category": "Identity",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 519,
    "name": "vela_guardian_519",
    "description": "Ensures cosmic law compliance",
    "category": "Compliance",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 520,
    "name": "puppis_validator_520",
    "description": "Validates interdimensional email routing",
    "category": "Email",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 521,
    "name": "argo_filter_521",
    "description": "Checks temporal loop prevention mechanisms",
    "category": "Validation",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 522,
    "name": "pyxis_scanner_522",
    "description": "Verifies quantum phone signal stability",
    "category": "Phone",
    "weightage": 50,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 523,
    "name": "antlia_monitor_523",
    "description": "Validates pocket dimension addresses",
    "category": "Address",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 524,
    "name": "sextans_processor_524",
    "description": "Detects reality distortion field breaches",
    "category": "Security",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 525,
    "name": "crater_checker_525",
    "description": "Checks multiversal payment reconciliation",
    "category": "Transaction",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 526,
    "name": "malus_analyzer_526",
    "description": "Validates consciousness backup integrity",
    "category": "Identity",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 527,
    "name": "corona_detector_527",
    "description": "Ensures universal harmony protocols",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 528,
    "name": "telescopium_engine_528",
    "description": "Validates quantum email superposition states",
    "category": "Email",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 529,
    "name": "microscopium_sentinel_529",
    "description": "Checks dimensional stability validation",
    "category": "Validation",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 530,
    "name": "indus_guardian_530",
    "description": "Verifies psychic communication clarity",
    "category": "Phone",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 531,
    "name": "octans_validator_531",
    "description": "Validates astral projection destinations",
    "category": "Address",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 532,
    "name": "tucana_filter_532",
    "description": "Detects temporal anomaly infiltration",
    "category": "Security",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 533,
    "name": "piscis_scanner_533",
    "description": "Checks soul energy transaction limits",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 534,
    "name": "grus_monitor_534",
    "description": "Validates quantum DNA sequencing",
    "category": "Identity",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 535,
    "name": "phoenix_processor_535",
    "description": "Ensures galactic trade law adherence",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 536,
    "name": "fornax_checker_536",
    "description": "Validates quantum entangled email delivery",
    "category": "Email",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 537,
    "name": "sculptor_analyzer_537",
    "description": "Checks reality matrix validation protocols",
    "category": "Validation",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 538,
    "name": "horologium_detector_538",
    "description": "Verifies telepathic frequency modulation",
    "category": "Phone",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 539,
    "name": "eridanus_engine_539",
    "description": "Validates parallel universe postal codes",
    "category": "Address",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 540,
    "name": "reticulum_sentinel_540",
    "description": "Detects consciousness transfer hijacking",
    "category": "Security",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 541,
    "name": "dorado_guardian_541",
    "description": "Checks ethereal payment validation",
    "category": "Transaction",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 542,
    "name": "pictor_validator_542",
    "description": "Validates quantum soul signature matching",
    "category": "Identity",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 543,
    "name": "volans_filter_543",
    "description": "Ensures dimensional police compliance",
    "category": "Compliance",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 544,
    "name": "carina_scanner_544",
    "description": "Validates quantum email timestamp accuracy",
    "category": "Email",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 545,
    "name": "vela_monitor_545",
    "description": "Checks multiverse data consistency",
    "category": "Validation",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 546,
    "name": "puppis_processor_546",
    "description": "Verifies astral communication protocols",
    "category": "Phone",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 547,
    "name": "argo_checker_547",
    "description": "Validates reality anchor coordinates",
    "category": "Address",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 548,
    "name": "pyxis_analyzer_548",
    "description": "Detects quantum virus infiltration",
    "category": "Security",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 549,
    "name": "antlia_detector_549",
    "description": "Checks dimensional currency conversion",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 550,
    "name": "sextans_engine_550",
    "description": "Validates consciousness fragment assembly",
    "category": "Identity",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 551,
    "name": "crater_sentinel_551",
    "description": "Ensures cosmic ethical standards",
    "category": "Compliance",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 552,
    "name": "malus_guardian_552",
    "description": "Validates quantum email coherence",
    "category": "Email",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 553,
    "name": "corona_validator_553",
    "description": "Checks temporal validation loop integrity",
    "category": "Validation",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 554,
    "name": "telescopium_filter_554",
    "description": "Verifies interdimensional call quality",
    "category": "Phone",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 555,
    "name": "microscopium_scanner_555",
    "description": "Validates quantum space-time addresses",
    "category": "Address",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 556,
    "name": "indus_monitor_556",
    "description": "Detects reality manipulation attacks",
    "category": "Security",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 557,
    "name": "octans_processor_557",
    "description": "Checks soul energy payment processing",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 558,
    "name": "tucana_checker_558",
    "description": "Validates quantum consciousness patterns",
    "category": "Identity",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 559,
    "name": "piscis_analyzer_559",
    "description": "Ensures multiversal treaty compliance",
    "category": "Compliance",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 560,
    "name": "grus_detector_560",
    "description": "Validates temporal email encryption",
    "category": "Email",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 561,
    "name": "phoenix_engine_561",
    "description": "Checks dimensional barrier validation",
    "category": "Validation",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 562,
    "name": "fornax_sentinel_562",
    "description": "Verifies psychic network connectivity",
    "category": "Phone",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 563,
    "name": "sculptor_guardian_563",
    "description": "Validates reality matrix coordinates",
    "category": "Address",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 564,
    "name": "horologium_validator_564",
    "description": "Detects consciousness virus propagation",
    "category": "Security",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 565,
    "name": "eridanus_filter_565",
    "description": "Checks quantum payment authentication",
    "category": "Transaction",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 566,
    "name": "reticulum_scanner_566",
    "description": "Validates soul contract signatures",
    "category": "Identity",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 567,
    "name": "dorado_monitor_567",
    "description": "Ensures cosmic balance regulations",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 568,
    "name": "pictor_processor_568",
    "description": "Validates interdimensional email headers",
    "category": "Email",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 569,
    "name": "volans_checker_569",
    "description": "Checks parallel processing validation",
    "category": "Validation",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 570,
    "name": "carina_analyzer_570",
    "description": "Verifies quantum telephone security",
    "category": "Phone",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 571,
    "name": "vela_detector_571",
    "description": "Validates dimensional portal addresses",
    "category": "Address",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 572,
    "name": "puppis_engine_572",
    "description": "Detects temporal paradox exploitation",
    "category": "Security",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 573,
    "name": "argo_sentinel_573",
    "description": "Checks ethereal transaction validation",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 574,
    "name": "pyxis_guardian_574",
    "description": "Validates quantum biometric encryption",
    "category": "Identity",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 575,
    "name": "antlia_validator_575",
    "description": "Ensures dimensional law enforcement",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 576,
    "name": "sextans_filter_576",
    "description": "Validates quantum email synchronization",
    "category": "Email",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 577,
    "name": "crater_scanner_577",
    "description": "Checks multiverse consistency validation",
    "category": "Validation",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 578,
    "name": "malus_monitor_578",
    "description": "Verifies consciousness transfer protocols",
    "category": "Phone",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 579,
    "name": "corona_processor_579",
    "description": "Validates reality anchor stability",
    "category": "Address",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 580,
    "name": "telescopium_checker_580",
    "description": "Detects quantum firewall breaches",
    "category": "Security",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 581,
    "name": "microscopium_analyzer_581",
    "description": "Checks soul energy transaction fees",
    "category": "Transaction",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 582,
    "name": "indus_detector_582",
    "description": "Validates dimensional identity verification",
    "category": "Identity",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 583,
    "name": "octans_engine_583",
    "description": "Ensures cosmic harmony standards",
    "category": "Compliance",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 584,
    "name": "tucana_sentinel_584",
    "description": "Validates temporal email routing",
    "category": "Email",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 585,
    "name": "piscis_guardian_585",
    "description": "Checks quantum validation algorithms",
    "category": "Validation",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 586,
    "name": "grus_validator_586",
    "description": "Verifies astral plane call quality",
    "category": "Phone",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 587,
    "name": "phoenix_filter_587",
    "description": "Validates pocket dimension coordinates",
    "category": "Address",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 588,
    "name": "fornax_scanner_588",
    "description": "Detects reality matrix corruption",
    "category": "Security",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 589,
    "name": "sculptor_monitor_589",
    "description": "Checks interdimensional payment routing",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 590,
    "name": "horologium_processor_590",
    "description": "Validates consciousness backup verification",
    "category": "Identity",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 591,
    "name": "eridanus_checker_591",
    "description": "Ensures galactic trade compliance",
    "category": "Compliance",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 592,
    "name": "reticulum_analyzer_592",
    "description": "Validates quantum email persistence",
    "category": "Email",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 593,
    "name": "dorado_detector_593",
    "description": "Checks dimensional stability validation",
    "category": "Validation",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 594,
    "name": "pictor_engine_594",
    "description": "Verifies telepathic communication encryption",
    "category": "Phone",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 595,
    "name": "volans_sentinel_595",
    "description": "Validates multiversal address formatting",
    "category": "Address",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 596,
    "name": "carina_guardian_596",
    "description": "Detects quantum intrusion attempts",
    "category": "Security",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 597,
    "name": "vela_validator_597",
    "description": "Checks soul energy payment validation",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 598,
    "name": "puppis_filter_598",
    "description": "Validates quantum DNA authentication",
    "category": "Identity",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 599,
    "name": "argo_scanner_599",
    "description": "Ensures universal justice protocols",
    "category": "Compliance",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 600,
    "name": "pyxis_monitor_600",
    "description": "Validates temporal email compression",
    "category": "Email",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 601,
    "name": "antlia_processor_601",
    "description": "Checks reality checkpoint validation",
    "category": "Validation",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 602,
    "name": "sextans_checker_602",
    "description": "Verifies quantum communication protocols",
    "category": "Phone",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 603,
    "name": "crater_analyzer_603",
    "description": "Validates dimensional transit routes",
    "category": "Address",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 604,
    "name": "malus_detector_604",
    "description": "Detects consciousness fragmentation attacks",
    "category": "Security",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 605,
    "name": "corona_engine_605",
    "description": "Checks ethereal payment authorization",
    "category": "Transaction",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 606,
    "name": "telescopium_sentinel_606",
    "description": "Validates soul signature consistency",
    "category": "Identity",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 607,
    "name": "microscopium_guardian_607",
    "description": "Ensures dimensional ethics compliance",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 608,
    "name": "indus_validator_608",
    "description": "Validates quantum email deduplication",
    "category": "Email",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 609,
    "name": "octans_filter_609",
    "description": "Checks temporal consistency validation",
    "category": "Validation",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 610,
    "name": "tucana_scanner_610",
    "description": "Verifies interdimensional call routing",
    "category": "Phone",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 611,
    "name": "piscis_monitor_611",
    "description": "Validates reality anchor coordinates",
    "category": "Address",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 612,
    "name": "grus_processor_612",
    "description": "Detects quantum tunnel exploitation",
    "category": "Security",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 613,
    "name": "phoenix_checker_613",
    "description": "Checks multiversal payment clearing",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 614,
    "name": "fornax_analyzer_614",
    "description": "Validates consciousness pattern matching",
    "category": "Identity",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 615,
    "name": "sculptor_detector_615",
    "description": "Ensures cosmic law enforcement",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 616,
    "name": "horologium_engine_616",
    "description": "Validates temporal email sequencing",
    "category": "Email",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 617,
    "name": "eridanus_sentinel_617",
    "description": "Checks quantum validation frameworks",
    "category": "Validation",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 618,
    "name": "reticulum_guardian_618",
    "description": "Verifies psychic network integrity",
    "category": "Phone",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 619,
    "name": "dorado_validator_619",
    "description": "Validates dimensional portal stability",
    "category": "Address",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 620,
    "name": "pictor_filter_620",
    "description": "Detects reality virus propagation",
    "category": "Security",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 621,
    "name": "volans_scanner_621",
    "description": "Checks soul energy transaction security",
    "category": "Transaction",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 622,
    "name": "carina_monitor_622",
    "description": "Validates quantum biometric stability",
    "category": "Identity",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 623,
    "name": "vela_processor_623",
    "description": "Ensures galactic harmony protocols",
    "category": "Compliance",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 624,
    "name": "puppis_checker_624",
    "description": "Validates interdimensional email archiving",
    "category": "Email",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 625,
    "name": "argo_analyzer_625",
    "description": "Checks parallel processing validation",
    "category": "Validation",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 626,
    "name": "pyxis_detector_626",
    "description": "Verifies consciousness communication security",
    "category": "Phone",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 627,
    "name": "antlia_engine_627",
    "description": "Validates quantum space addresses",
    "category": "Address",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 628,
    "name": "sextans_sentinel_628",
    "description": "Detects temporal loop vulnerabilities",
    "category": "Security",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 629,
    "name": "crater_guardian_629",
    "description": "Checks ethereal payment protocols",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 630,
    "name": "malus_validator_630",
    "description": "Validates soul contract integrity",
    "category": "Identity",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 631,
    "name": "corona_filter_631",
    "description": "Ensures universal peace accords",
    "category": "Compliance",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 632,
    "name": "telescopium_scanner_632",
    "description": "Validates quantum email optimization",
    "category": "Email",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 633,
    "name": "microscopium_monitor_633",
    "description": "Checks multiverse validation protocols",
    "category": "Validation",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 634,
    "name": "indus_processor_634",
    "description": "Verifies astral plane communication",
    "category": "Phone",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 635,
    "name": "octans_checker_635",
    "description": "Validates dimensional boundary markers",
    "category": "Address",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 636,
    "name": "tucana_analyzer_636",
    "description": "Detects consciousness transfer tampering",
    "category": "Security",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 637,
    "name": "piscis_detector_637",
    "description": "Checks quantum payment reconciliation",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 638,
    "name": "grus_engine_638",
    "description": "Validates dimensional identity fusion",
    "category": "Identity",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 639,
    "name": "phoenix_sentinel_639",
    "description": "Ensures cosmic balance maintenance",
    "category": "Compliance",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 640,
    "name": "fornax_guardian_640",
    "description": "Validates temporal email compression",
    "category": "Email",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 641,
    "name": "sculptor_validator_641",
    "description": "Checks reality matrix validation",
    "category": "Validation",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 642,
    "name": "horologium_filter_642",
    "description": "Verifies interdimensional call security",
    "category": "Phone",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 643,
    "name": "eridanus_scanner_643",
    "description": "Validates quantum portal coordinates",
    "category": "Address",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 644,
    "name": "reticulum_monitor_644",
    "description": "Detects reality anchor manipulation",
    "category": "Security",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 645,
    "name": "dorado_processor_645",
    "description": "Checks soul energy payment validation",
    "category": "Transaction",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 646,
    "name": "pictor_checker_646",
    "description": "Validates consciousness backup encryption",
    "category": "Identity",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 647,
    "name": "volans_analyzer_647",
    "description": "Ensures dimensional law compliance",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 648,
    "name": "carina_detector_648",
    "description": "Validates quantum email synchronization",
    "category": "Email",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 649,
    "name": "vela_engine_649",
    "description": "Checks temporal validation consistency",
    "category": "Validation",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 650,
    "name": "puppis_sentinel_650",
    "description": "Verifies psychic communication encryption",
    "category": "Phone",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 651,
    "name": "argo_guardian_651",
    "description": "Validates multiversal address routing",
    "category": "Address",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 652,
    "name": "pyxis_validator_652",
    "description": "Detects quantum firewall bypasses",
    "category": "Security",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 653,
    "name": "antlia_filter_653",
    "description": "Checks ethereal transaction processing",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 654,
    "name": "sextans_scanner_654",
    "description": "Validates soul signature verification",
    "category": "Identity",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 655,
    "name": "crater_monitor_655",
    "description": "Ensures galactic trade standards",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 656,
    "name": "malus_processor_656",
    "description": "Validates interdimensional email routing",
    "category": "Email",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 657,
    "name": "corona_checker_657",
    "description": "Checks quantum validation frameworks",
    "category": "Validation",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 658,
    "name": "telescopium_analyzer_658",
    "description": "Verifies consciousness transfer protocols",
    "category": "Phone",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 659,
    "name": "microscopium_detector_659",
    "description": "Validates dimensional portal security",
    "category": "Address",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 660,
    "name": "indus_engine_660",
    "description": "Detects reality matrix infiltration",
    "category": "Security",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 661,
    "name": "octans_sentinel_661",
    "description": "Checks quantum payment authorization",
    "category": "Transaction",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 662,
    "name": "tucana_guardian_662",
    "description": "Validates biometric consciousness patterns",
    "category": "Identity",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 663,
    "name": "piscis_validator_663",
    "description": "Ensures universal justice protocols",
    "category": "Compliance",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 664,
    "name": "grus_filter_664",
    "description": "Validates temporal email persistence",
    "category": "Email",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 665,
    "name": "phoenix_scanner_665",
    "description": "Checks dimensional consistency validation",
    "category": "Validation",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 666,
    "name": "fornax_monitor_666",
    "description": "Verifies astral communication quality",
    "category": "Phone",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 667,
    "name": "sculptor_processor_667",
    "description": "Validates quantum space coordinates",
    "category": "Address",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 668,
    "name": "horologium_checker_668",
    "description": "Detects consciousness virus infiltration",
    "category": "Security",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 669,
    "name": "eridanus_analyzer_669",
    "description": "Checks soul energy transaction limits",
    "category": "Transaction",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 670,
    "name": "reticulum_detector_670",
    "description": "Validates dimensional identity authentication",
    "category": "Identity",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 671,
    "name": "dorado_engine_671",
    "description": "Ensures cosmic harmony maintenance",
    "category": "Compliance",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 672,
    "name": "pictor_sentinel_672",
    "description": "Validates quantum email compression",
    "category": "Email",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 673,
    "name": "volans_guardian_673",
    "description": "Checks parallel universe validation",
    "category": "Validation",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 674,
    "name": "carina_validator_674",
    "description": "Verifies interdimensional call routing",
    "category": "Phone",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 675,
    "name": "vela_filter_675",
    "description": "Validates reality anchor coordinates",
    "category": "Address",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 676,
    "name": "puppis_scanner_676",
    "description": "Detects temporal paradox exploitation",
    "category": "Security",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 677,
    "name": "argo_monitor_677",
    "description": "Checks ethereal payment validation",
    "category": "Transaction",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 678,
    "name": "pyxis_processor_678",
    "description": "Validates consciousness backup integrity",
    "category": "Identity",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 679,
    "name": "antlia_checker_679",
    "description": "Ensures dimensional law enforcement",
    "category": "Compliance",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 680,
    "name": "sextans_analyzer_680",
    "description": "Validates quantum email optimization",
    "category": "Email",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 681,
    "name": "crater_detector_681",
    "description": "Checks multiverse consistency protocols",
    "category": "Validation",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 682,
    "name": "malus_engine_682",
    "description": "Verifies psychic communication security",
    "category": "Phone",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 683,
    "name": "corona_sentinel_683",
    "description": "Validates dimensional portal stability",
    "category": "Address",
    "weightage": 100,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 684,
    "name": "telescopium_guardian_684",
    "description": "Detects quantum tunnel vulnerabilities",
    "category": "Security",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 685,
    "name": "microscopium_validator_685",
    "description": "Checks soul energy payment processing",
    "category": "Transaction",
    "weightage": 0,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 686,
    "name": "indus_filter_686",
    "description": "Validates quantum biometric encryption",
    "category": "Identity",
    "weightage": 75,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 687,
    "name": "octans_scanner_687",
    "description": "Ensures galactic peace accords",
    "category": "Compliance",
    "weightage": 50,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 688,
    "name": "tucana_monitor_688",
    "description": "Validates temporal email synchronization",
    "category": "Email",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 689,
    "name": "piscis_processor_689",
    "description": "Checks quantum validation algorithms",
    "category": "Validation",
    "weightage": 25,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 690,
    "name": "grus_checker_690",
    "description": "Verifies consciousness transfer encryption",
    "category": "Phone",
    "weightage": 0,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 691,
    "name": "phoenix_analyzer_691",
    "description": "Validates multiversal address formatting",
    "category": "Address",
    "weightage": 75,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 692,
    "name": "fornax_detector_692",
    "description": "Detects reality matrix corruption",
    "category": "Security",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 693,
    "name": "sculptor_engine_693",
    "description": "Checks interdimensional payment routing",
    "category": "Transaction",
    "weightage": 100,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 694,
    "name": "horologium_sentinel_694",
    "description": "Validates soul contract authenticity",
    "category": "Identity",
    "weightage": 25,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 695,
    "name": "eridanus_guardian_695",
    "description": "Ensures universal justice protocols",
    "category": "Compliance",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 696,
    "name": "reticulum_validator_696",
    "description": "Validates quantum email persistence",
    "category": "Email",
    "weightage": 75,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 697,
    "name": "dorado_filter_697",
    "description": "Checks dimensional stability validation",
    "category": "Validation",
    "weightage": 50,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  },
  {
    "id": 698,
    "name": "pictor_scanner_698",
    "description": "Verifies astral plane communication",
    "category": "Phone",
    "weightage": 100,
    "isCustom": true,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 699,
    "name": "volans_monitor_699",
    "description": "Validates quantum space coordinates",
    "category": "Address",
    "weightage": 25,
    "isCustom": false,
    "blocker": false,
    "rulesJson": []
  },
  {
    "id": 700,
    "name": "carina_processor_700",
    "description": "Detects consciousness fragmentation attacks",
    "category": "Security",
    "weightage": 0,
    "isCustom": false,
    "blocker": true,
    "rulesJson": []
  }
]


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


  function getCookieValue(cookieName) {
  const cookies = document.cookie.split(';');
  for (let cookie of cookies) {
    let [name, value] = cookie.trim().split('=');
    if (name === cookieName) {
      return decodeURIComponent(value);
    }
  }
  return null;
}

  export default function RuleEngine() {
    const [refresh, setRefresh] = useState(false);
    const [loading, setLoading] = useState(true);
    const [isInitialLoad, setIsInitialLoad] = useState(true);
    const [data, setData] = useState([]);
    const [openDialog, setOpenDialog] = useState(false);
    const [ruleSelectedForEditting,setRuleSelectedForEditting]=useState(null);
    const [role,setRole]=useState(null);
    const navigate=useNavigate();

    const ListOfCategories=useRef(null);
    const originalData=useRef(null);
    const allRules_LookUp=useRef(null);
    const allCategory_LookUp=useRef(null);


    const initializeDataStructure=(rulesData)=>
    {
      originalData.current=rulesData;
      const allRules_LookUp_Obj={};
      const allCategory_LookUp_Obj={};

      allCategory_LookUp_Obj["Blocker"]=[];
      rulesData.forEach((rule)=>
      {
        allRules_LookUp_Obj[rule.id]=rule;

        if(!allCategory_LookUp_Obj[rule.category])
        {
          allCategory_LookUp_Obj[rule.category]=[];
        }

        if(rule.blocker)
        {
          allCategory_LookUp_Obj["Blocker"].push(rule.id);
        }
        allCategory_LookUp_Obj[rule.category].push(rule.id)
      })

      allRules_LookUp.current=allRules_LookUp_Obj;
      allCategory_LookUp.current=allCategory_LookUp_Obj;
      ListOfCategories.current=Object.keys(allCategory_LookUp_Obj);
      setData(rulesData);

      console.log(allRules_LookUp.current);
      console.log(allCategory_LookUp.current);
      console.log(ListOfCategories.current);

    }

    const fetchData = async (val = 0) => {
      try {
        // console.log(val);
        if (val === 1) {
          setLoading(true);
        }
        if (isInitialLoad) {
          setLoading(true);
        }

        let res = await fetch(
          `${process.env.REACT_APP_BASE_URL}/api/v1/rule_configuration`,
          {
            credentials:"include"
          }
        );
        // let resData = await res.json();
        let resData = [...b1,...b2 ,...b3,...b4];
      
        if (!res.ok) {

          if(res.status===401)
          {
            ErrorToaster("Session Expired. Please login again ! ");
            navigate("/",{
              replace:true
            });
          }

          throw new Error(resData.message || "Failed to fetch Data");
        }


        // console.log(`res--------->`, resData);
        // and saving it in the localeStorage
        // localStorage.setItem("RuleData", JSON.stringify(resData));
        // localStorage.setItem("ActualRuleData", JSON.stringify(resData));
        // setData(resData);
        // ListOfCategories.current=Array.from(new Set(resData.reduce((acc,elem)=>acc.concat(elem.category),[])));
        localStorage.setItem("CheckRuleData", JSON.stringify(resData));

        initializeDataStructure(resData);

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

    // if (!data || data.length == 0) {
    //   return <Typography>Loading...</Typography>;
    // }

    const logoutHandler = async () => {
      const res = await fetch(`${process.env.REACT_APP_BASE_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
      const resData = await res.json();
      console.log("resData", resData);

      if (res.status === 200 && resData.message === "Logged out") {
            localStorage.removeItem("role")
        navigate("/",{
          replace:true
        });
      }
      
      if(!res.ok) {
        if (res.status === 401) {
              localStorage.removeItem("role")
            ErrorToaster("Session Expired. Please login again !");
            navigate("/",{
              replace:true
            });
        }
      }

    };

    useEffect(()=>
    {
      const getRole=localStorage.getItem("role");
      // if getRole is does not exist it will return null
      if(!getRole)
      {
        console.log(`role does not exist in localStorage , that why i have directed the page back to login and removed the refresh token`)
        logoutHandler();
      }

      setRole(getRole);
    },[])

  //   useEffect(() => {
  //   const roleValue = getCookieValue('role');
  //   if(!roleValue)
  //   {
  //     logoutHandler();
  //   }
  //   else
  //   {
  //     setRole(roleValue);
  //   }
  // }, []);

    return (
      <Box
        sx={{
          width: "100vw",
          height: "92.8vh",
          // backgroundImage: `url(${BlueBg})`,
          backgroundImage: `url(${RuleEngineGreen})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          display: "flex",
          flexDirection: "column",
          // paddingTop: "100px",
          // marginTop: "-75px",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {openDialog && (
      <Box
      onClick={()=>{
        setOpenDialog((prev)=>!prev)
        setRuleSelectedForEditting(null);
      }}
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.8)",
          zIndex: 800, // Ensures it's above the background but below content
        }}
      />
    )}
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
              backgroundColor: "white",
              width: "87vw",
              paddingInline: "1vw",
              borderRadius: "20px",
              paddingBlock: "2vh",
              height: "82vh",
              // overflow: "hidden",
              position:"relative"
            }}
          >
            <RuleEngineSection1 data={data} />
            <RuleEngineSection2
              role={role}
              ListOfCategories={ListOfCategories}
              setOpenDialog={setOpenDialog}
              openDialog={openDialog}
              data={data}
              setData={setData}
              functionFetch={fetchData}
              setRuleSelectedForEditting={setRuleSelectedForEditting}
              ruleSelectedForEditting={ruleSelectedForEditting}
              fetchData={fetchData}

              // AG TABLE Optimizaton Props
              allRules_LookUp={allRules_LookUp}
              allCategory_LookUp={allCategory_LookUp}
              originalData={originalData}
            />
            <img src={bargadLogoTransparent} style={{position:"absolute" , bottom:"-3%" , right:'0%' , height:'1.57vh'}} />
          </Box>
        )}
      </Box>
    );
  }
