import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// import BlueBg from "../Assests/blueBackground.svg";
import RuleEngineGreen from "../Assests/RuleEngineGreen.svg";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
} from "@mui/material";
import Bg from "../Assests/RuleEngineBg.png";
import axios from "axios";

import newCasesIcon from "../Assests/newCasesIcon.svg";
import closedCasesIcon from "../Assests/closedCasesIcon.png";
import openCasesIcon from "../Assests/openCasesIcon.png";
import stopWatchIcon from "../Assests/stopWatchIcon.png";
import calenderInfoIcon from "../Assests/calenderInfoIcon.svg";
import bargadLogoTransparent from "../Assests/bargadLogoTransparent.svg";

import SliderTabButton from "../Components/RuleEngine/TabSwitch";
import ErrorToaster from "../Components/Toast/ErrorToaster";

const colorP = {
  P1: "#C60000",
  P2: "#FE0000",
  P3: "#F7BA00",
  P4: "#91D14D",
  P5: "#01AE4D",
};

export default function CaseSummary() {
  const [caseSummary, setCaseSummary] = useState(null);
  const navigate = useNavigate();

  const handleCellClick = (priority, status) => {
    if (status === null && priority === null) {
      navigate(`/casemanager`);
      return;
    } else if (priority === null) {
      navigate(`/casemanager?status=${status}`);
      return;
    } else if (status === null) {
      navigate(`/casemanager?priority=${priority}`);
      return;
    }
    navigate(`/casemanager?priority=${priority}&status=${status}`);
  };

  const fetchData = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/api/v1/casesummaryinfo`,
        { withCredentials: true }
      );

      setCaseSummary(response.data);
      console.log(response); // Assuming the first object in the array is needed
    } catch (error) {
      if (error.status === 401) {
        ErrorToaster("Session Expired. Please login again !");
        navigate("/",{
          replace:true
        });
      }

      console.error("Error fetching case summary:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (!caseSummary) {
    return <Typography>Loading...</Typography>;
  }

  const statusData = [
    {
      label: "New Cases",
      count: caseSummary?.totalNewCase ?? "NA",
      color: "#DBE5EE",
      textColour: "#3C4043",
      APICall: "New",
      icon: (
        <svg
          style={{ height: "5vh", width: "5vh" }}
          viewBox="0 0 45 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#filter0_dd_1741_6522)">
            <rect
              x="4"
              y="3.125"
              width="36.75"
              height="36.75"
              rx="18.375"
              fill="#FAFAFA"
            />
            <path
              d="M30.4056 17.2194L25.1556 11.9694C25.0859 11.8997 25.0032 11.8445 24.9121 11.8069C24.8211 11.7693 24.7235 11.7499 24.625 11.75H15.625C15.2272 11.75 14.8456 11.908 14.5643 12.1893C14.283 12.4706 14.125 12.8522 14.125 13.25V29.75C14.125 30.1478 14.283 30.5294 14.5643 30.8107C14.8456 31.092 15.2272 31.25 15.625 31.25H29.125C29.5228 31.25 29.9044 31.092 30.1857 30.8107C30.467 30.5294 30.625 30.1478 30.625 29.75V17.75C30.6251 17.6515 30.6057 17.5539 30.5681 17.4629C30.5305 17.3718 30.4753 17.2891 30.4056 17.2194ZM25.375 14.3103L28.0647 17H25.375V14.3103ZM29.125 29.75H15.625V13.25H23.875V17.75C23.875 17.9489 23.954 18.1397 24.0947 18.2803C24.2353 18.421 24.4261 18.5 24.625 18.5H29.125V29.75ZM25.375 23.75C25.375 23.9489 25.296 24.1397 25.1553 24.2803C25.0147 24.421 24.8239 24.5 24.625 24.5H23.125V26C23.125 26.1989 23.046 26.3897 22.9053 26.5303C22.7647 26.671 22.5739 26.75 22.375 26.75C22.1761 26.75 21.9853 26.671 21.8447 26.5303C21.704 26.3897 21.625 26.1989 21.625 26V24.5H20.125C19.9261 24.5 19.7353 24.421 19.5947 24.2803C19.454 24.1397 19.375 23.9489 19.375 23.75C19.375 23.5511 19.454 23.3603 19.5947 23.2197C19.7353 23.079 19.9261 23 20.125 23H21.625V21.5C21.625 21.3011 21.704 21.1103 21.8447 20.9697C21.9853 20.829 22.1761 20.75 22.375 20.75C22.5739 20.75 22.7647 20.829 22.9053 20.9697C23.046 21.1103 23.125 21.3011 23.125 21.5V23H24.625C24.8239 23 25.0147 23.079 25.1553 23.2197C25.296 23.3603 25.375 23.5511 25.375 23.75Z"
              fill="#156E2D"
            />
          </g>
          <defs>
            <filter
              id="filter0_dd_1741_6522"
              x="0"
              y="0.125"
              width="44.75"
              height="47.75"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feMorphology
                radius="3"
                operator="dilate"
                in="SourceAlpha"
                result="effect1_dropShadow_1741_6522"
              />
              <feOffset />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.15 0"
              />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_1741_6522"
              />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy="4" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
              />
              <feBlend
                mode="normal"
                in2="effect1_dropShadow_1741_6522"
                result="effect2_dropShadow_1741_6522"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect2_dropShadow_1741_6522"
                result="shape"
              />
            </filter>
          </defs>
        </svg>
      ),
    },
    {
      label: "Open Cases",
      count: caseSummary?.totalOpenedCase ?? "NA",
      color: "#DBE5EE",
      textColour: "#3C4043",
      APICall: "Opened",
      icon: (
        <svg
          style={{ height: "5vh", width: "5vh" }}
          viewBox="0 0 48 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#filter0_dd_1741_6528)">
            <rect
              x="4.5"
              y="3"
              width="39"
              height="39"
              rx="19.5"
              fill="#FAFAFA"
            />
            <path
              d="M34.9688 20.8725C34.8295 20.6795 34.6464 20.5224 34.4345 20.4142C34.2226 20.3059 33.988 20.2497 33.75 20.25H32.25V18.75C32.25 18.3522 32.092 17.9706 31.8107 17.6893C31.5294 17.408 31.1478 17.25 30.75 17.25H24.2503L21.6506 15.3C21.3905 15.1061 21.075 15.0009 20.7506 15H15.75C15.3522 15 14.9706 15.158 14.6893 15.4393C14.408 15.7206 14.25 16.1022 14.25 16.5V30C14.25 30.1989 14.329 30.3897 14.4697 30.5303C14.6103 30.671 14.8011 30.75 15 30.75H31.7906C31.948 30.75 32.1015 30.7005 32.2292 30.6085C32.3569 30.5164 32.4524 30.3865 32.5022 30.2372L35.1731 22.2244C35.2482 21.9989 35.2689 21.7589 35.2334 21.5239C35.1978 21.2889 35.1072 21.0657 34.9688 20.8725ZM20.7506 16.5L23.55 18.6C23.6798 18.6974 23.8377 18.75 24 18.75H30.75V20.25H18.5409C18.2261 20.25 17.9192 20.349 17.6638 20.5331C17.4084 20.7172 17.2174 20.9769 17.1178 21.2756L15.75 25.3781V16.5H20.7506ZM31.2506 29.25H16.0406L18.5409 21.75H33.75L31.2506 29.25Z"
              fill="#156E2D"
            />
          </g>
          <defs>
            <filter
              id="filter0_dd_1741_6528"
              x="0.5"
              y="0"
              width="47"
              height="50"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feMorphology
                radius="3"
                operator="dilate"
                in="SourceAlpha"
                result="effect1_dropShadow_1741_6528"
              />
              <feOffset />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.15 0"
              />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_1741_6528"
              />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy="4" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
              />
              <feBlend
                mode="normal"
                in2="effect1_dropShadow_1741_6528"
                result="effect2_dropShadow_1741_6528"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect2_dropShadow_1741_6528"
                result="shape"
              />
            </filter>
          </defs>
        </svg>
      ),
    },
    {
      label: "In-Progress Cases",
      count: caseSummary?.totalInProgressCase ?? "NA",
      color: "#DBE5EE",
      textColour: "#3C4043",
      APICall: "In-Progress",
      icon: (
        <svg
          style={{ height: "5vh", width: "5vh" }}
          width="47"
          height="50"
          viewBox="0 0 47 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#filter0_dd_1741_6534)">
            <rect x="4" y="3" width="39" height="39" rx="19.5" fill="#FAFAFA" />
            <path
              d="M23.5 14.25C21.72 14.25 19.9799 14.7778 18.4999 15.7668C17.0198 16.7557 15.8663 18.1613 15.1851 19.8059C14.5039 21.4504 14.3257 23.26 14.6729 25.0058C15.0202 26.7516 15.8774 28.3553 17.136 29.614C18.3947 30.8726 19.9984 31.7298 21.7442 32.0771C23.49 32.4243 25.2996 32.2461 26.9442 31.5649C28.5887 30.8837 29.9943 29.7302 30.9832 28.2501C31.9722 26.7701 32.5 25.03 32.5 23.25C32.4973 20.8639 31.5482 18.5763 29.861 16.8891C28.1737 15.2018 25.8861 14.2527 23.5 14.25ZM23.5 30.75C22.0166 30.75 20.5666 30.3101 19.3332 29.486C18.0999 28.6619 17.1386 27.4906 16.5709 26.1201C16.0033 24.7497 15.8547 23.2417 16.1441 21.7868C16.4335 20.332 17.1478 18.9956 18.1967 17.9467C19.2456 16.8978 20.582 16.1835 22.0368 15.8941C23.4917 15.6047 24.9997 15.7532 26.3701 16.3209C27.7406 16.8886 28.9119 17.8499 29.736 19.0832C30.5601 20.3166 31 21.7666 31 23.25C30.9978 25.2384 30.2069 27.1448 28.8008 28.5508C27.3948 29.9569 25.4884 30.7478 23.5 30.75ZM27.7806 18.9694C27.8504 19.039 27.9057 19.1217 27.9434 19.2128C27.9812 19.3038 28.0006 19.4014 28.0006 19.5C28.0006 19.5986 27.9812 19.6962 27.9434 19.7872C27.9057 19.8783 27.8504 19.961 27.7806 20.0306L24.0306 23.7806C23.9609 23.8503 23.8782 23.9056 23.7872 23.9433C23.6961 23.981 23.5986 24.0004 23.5 24.0004C23.4015 24.0004 23.3039 23.981 23.2128 23.9433C23.1218 23.9056 23.0391 23.8503 22.9694 23.7806C22.8997 23.7109 22.8444 23.6282 22.8067 23.5372C22.769 23.4461 22.7496 23.3485 22.7496 23.25C22.7496 23.1515 22.769 23.0539 22.8067 22.9628C22.8444 22.8718 22.8997 22.7891 22.9694 22.7194L26.7194 18.9694C26.789 18.8996 26.8718 18.8443 26.9628 18.8066C27.0538 18.7688 27.1514 18.7494 27.25 18.7494C27.3486 18.7494 27.4462 18.7688 27.5372 18.8066C27.6283 18.8443 27.711 18.8996 27.7806 18.9694ZM20.5 12C20.5 11.8011 20.579 11.6103 20.7197 11.4697C20.8603 11.329 21.0511 11.25 21.25 11.25H25.75C25.9489 11.25 26.1397 11.329 26.2803 11.4697C26.421 11.6103 26.5 11.8011 26.5 12C26.5 12.1989 26.421 12.3897 26.2803 12.5303C26.1397 12.671 25.9489 12.75 25.75 12.75H21.25C21.0511 12.75 20.8603 12.671 20.7197 12.5303C20.579 12.3897 20.5 12.1989 20.5 12Z"
              fill="#156E2D"
            />
          </g>
          <defs>
            <filter
              id="filter0_dd_1741_6534"
              x="0"
              y="0"
              width="47"
              height="50"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feMorphology
                radius="3"
                operator="dilate"
                in="SourceAlpha"
                result="effect1_dropShadow_1741_6534"
              />
              <feOffset />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.15 0"
              />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_1741_6534"
              />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy="4" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
              />
              <feBlend
                mode="normal"
                in2="effect1_dropShadow_1741_6534"
                result="effect2_dropShadow_1741_6534"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect2_dropShadow_1741_6534"
                result="shape"
              />
            </filter>
          </defs>
        </svg>
      ),
    },
    {
      label: "Closed Cases",
      count: caseSummary?.totalClosedCase ?? "NA",
      color: "#DBE5EE",
      textColour: "#3C4043",
      APICall: "Closed",
      icon: (
        <svg
          style={{ height: "5vh", width: "5vh" }}
          viewBox="0 0 48 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#filter0_dd_1741_6540)">
            <rect
              x="4.5"
              y="3"
              width="39"
              height="39"
              rx="19.5"
              fill="#FAFAFA"
            />
            <path
              d="M31.5 13.5H16.5C16.1022 13.5 15.7206 13.658 15.4393 13.9393C15.158 14.2206 15 14.6022 15 15V30C15 30.3978 15.158 30.7794 15.4393 31.0607C15.7206 31.342 16.1022 31.5 16.5 31.5H31.5C31.8978 31.5 32.2794 31.342 32.5607 31.0607C32.842 30.7794 33 30.3978 33 30V15C33 14.6022 32.842 14.2206 32.5607 13.9393C32.2794 13.658 31.8978 13.5 31.5 13.5ZM31.5 30H16.5V15H31.5V30ZM27.5306 20.0306L25.0603 22.5L27.5306 24.9694C27.6003 25.0391 27.6556 25.1218 27.6933 25.2128C27.731 25.3039 27.7504 25.4015 27.7504 25.5C27.7504 25.5985 27.731 25.6961 27.6933 25.7872C27.6556 25.8782 27.6003 25.9609 27.5306 26.0306C27.4609 26.1003 27.3782 26.1556 27.2872 26.1933C27.1961 26.231 27.0985 26.2504 27 26.2504C26.9015 26.2504 26.8039 26.231 26.7128 26.1933C26.6218 26.1556 26.5391 26.1003 26.4694 26.0306L24 23.5603L21.5306 26.0306C21.4609 26.1003 21.3782 26.1556 21.2872 26.1933C21.1961 26.231 21.0985 26.2504 21 26.2504C20.9015 26.2504 20.8039 26.231 20.7128 26.1933C20.6218 26.1556 20.5391 26.1003 20.4694 26.0306C20.3997 25.9609 20.3444 25.8782 20.3067 25.7872C20.269 25.6961 20.2496 25.5985 20.2496 25.5C20.2496 25.4015 20.269 25.3039 20.3067 25.2128C20.3444 25.1218 20.3997 25.0391 20.4694 24.9694L22.9397 22.5L20.4694 20.0306C20.3286 19.8899 20.2496 19.699 20.2496 19.5C20.2496 19.301 20.3286 19.1101 20.4694 18.9694C20.6101 18.8286 20.801 18.7496 21 18.7496C21.199 18.7496 21.3899 18.8286 21.5306 18.9694L24 21.4397L26.4694 18.9694C26.5391 18.8997 26.6218 18.8444 26.7128 18.8067C26.8039 18.769 26.9015 18.7496 27 18.7496C27.0985 18.7496 27.1961 18.769 27.2872 18.8067C27.3782 18.8444 27.4609 18.8997 27.5306 18.9694C27.6003 19.0391 27.6556 19.1218 27.6933 19.2128C27.731 19.3039 27.7504 19.4015 27.7504 19.5C27.7504 19.5985 27.731 19.6961 27.6933 19.7872C27.6556 19.8782 27.6003 19.9609 27.5306 20.0306Z"
              fill="#156E2D"
            />
          </g>
          <defs>
            <filter
              id="filter0_dd_1741_6540"
              x="0.5"
              y="0"
              width="47"
              height="50"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feMorphology
                radius="3"
                operator="dilate"
                in="SourceAlpha"
                result="effect1_dropShadow_1741_6540"
              />
              <feOffset />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.15 0"
              />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_1741_6540"
              />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy="4" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
              />
              <feBlend
                mode="normal"
                in2="effect1_dropShadow_1741_6540"
                result="effect2_dropShadow_1741_6540"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect2_dropShadow_1741_6540"
                result="shape"
              />
            </filter>
          </defs>
        </svg>
      ),
    },
  ];

  const gridData = [
    {
      priority: "P1",
      values: [
        caseSummary?.darkRedNew ?? "NA",
        caseSummary?.darkRedOpened ?? "NA",
        caseSummary?.darkRedInProgress ?? "NA",
        caseSummary?.darkRedClosed ?? "NA",
      ],
    },
    {
      priority: "P2",
      values: [
        caseSummary?.redNew ?? "NA",
        caseSummary?.redOpened ?? "NA",
        caseSummary?.redInProgress ?? "NA",
        caseSummary?.redClosed ?? "NA",
      ],
    },
    {
      priority: "P3",
      values: [
        caseSummary?.amberNew ?? "NA",
        caseSummary?.amberOpened ?? "NA",
        caseSummary?.amberInProgress ?? "NA",
        caseSummary?.amberClosed ?? "NA",
      ],
    },
    {
      priority: "P4",
      values: [
        caseSummary?.greenNew ?? "NA",
        caseSummary?.greenOpened ?? "NA",
        caseSummary?.greenInProgress ?? "NA",
        caseSummary?.greenClosed ?? "NA",
      ],
    },
    {
      priority: "P5",
      values: [
        caseSummary?.darkGreenNew ?? "NA",
        caseSummary?.darkGreenOpened ?? "NA",
        caseSummary?.darkGreenInProgress ?? "NA",
        caseSummary?.darkGreenClosed ?? "NA",
      ],
    },
  ];
  return (
    <Box
      sx={{
        width: "100%",
        height: "92.8vh",
        backgroundImage: `url(${RuleEngineGreen})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        overflow: "hidden",
        // display: "flex",
        // flexDirection: "column",
        // paddingTop: "100px",
        // marginTop: "-75px",
        // alignItems: "center",
        // justifyContent:"center",
        paddingTop: "30px",
        paddingBottom: "10px",
      }}
    >
      <Box
        sx={{
          padding: "2.75vh",
          width: "84vw",
          height: "82vh",
          margin: "0 auto",
          bgcolor: "#FAFAFA",
          borderRadius: "8px",
          // overflow: "hidden",
          boxShadow: 4,
          position: "relative",
        }}
      >
        <SliderTabButton />
        <p
          style={{
            fontSize: "3.5vh",
            fontWeight: "bold",
            marginBlock: "10px",
            textAlign: "left",
            fontFamily: "Mulish",
          }}
        >
          Summary
        </p>

        <p
          style={{
            fontSize: "2.1vh",
            textAlign: "left",
            marginBlock: "0px",
            marginBottom: "10px",
            fontWeight: "600",
          }}
        >
          All cases according to status
        </p>

        <Box
          sx={{
            display: "flex",
            gap: "0.26vw",
            mb: 4,
            textAlign: "left",
            marginBottom: "0.93vh",
          }}
        >
          {statusData.map((status, index) => (
            <div
              key={index}
              style={{
                flex: 1,
                height: "13.43vh",
                padding: "0.42vh",
                background: "#BFD6C5",
                overflow: "hidden",
                borderRadius: "1.5vh",
              }}
            >
              <Box
                // key={status.label}
                sx={{
                  // flex: 1,
                  padding: "0.93vh 1.56vw", // 10px 30px converted
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "left",
                  justifyContent: "center",
                  gap: "0px",
                  // border: "1px solid rgb(255,255,255,0.2)",
                  textAlign: "left",
                  backgroundImage:
                    "linear-gradient(to bottom, #1B8C3A , #16B040)",
                  borderRadius: "1.26vh", // 14px converted
                  // height: "13.43vh", // 145px converted to vh
                  color: "white",
                  margin: "0px",
                  height: "100%",
                  width: "100%",
                  border: "0.21vh solid #128932",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: "0.26vw", // 5px converted
                    alignItems: "center",
                  }}
                >
                  {status.icon}
                  {/* <img
                  src={status.icon}
                  style={{
                    height: "4vh",
                    width: "4vh",
                  }}
                /> */}
                  <p
                    style={{
                      fontSize: "2.22vh", // Responsive font with limits
                      marginBlock: "0px",
                      marginBottom: "0.46vh", // 5px converted
                      fontWeight: 600,
                    }}
                  >
                    {status.label || "label"}
                  </p>
                </div>
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: "2.96vh", // Responsive font with limits
                    fontWeight: "700",
                    marginLeft: "0.65vw", // 6px converted
                    fontWeight: 800,
                  }}
                >
                  {status.count || 0}
                </Typography>
              </Box>
            </div>
          ))}
        </Box>

        <div
          style={{
            height:
              "calc(82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh)",
            border: "1px solid #F1F1F1",
            borderRadius: "5px",
          }}
        >
          {/*  height of this  */}
          <Typography
            variant="h6"
            sx={{
              mb: "0px",
              textAlign: "left",
              fontSize: "2.2vh",
              paddingLeft: "4px",
              fontWeight: "700",
            }}
          >
            All cases according to priority
          </Typography>
          {/* -------------------------------------------- */}

          <TableContainer
            sx={{
              height:
                "calc(82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px)",
              maxHeight:
                "calc(82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px)",
              overflow: "hidden", // Prevent any overflow
              border: "none !important",
              paddingBottom: "10px",
              // borderBottom:"2px solid #000000"
            }}
            component={Box}
          >
            <Table
              sx={{
                height: "100%",
                minWidth: "100%",
                tableLayout: "fixed", // Fixed layout for exact sizing,
                border: "none !important",
              }}
              stickyHeader
            >
              <TableHead>
                <TableRow
                  sx={{
                    height:
                      "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px) / 6)",
                    maxHeight:
                      "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px) / 6)",
                    "& .MuiTableCell-root": {
                      padding: "0.46vh", // 5px converted to vh
                      backgroundColor: "#FAFAFA",
                      overflow: "hidden",
                      height:
                        "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px ) / 6)",
                      maxHeight:
                        "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px ) / 6)",
                    },
                  }}
                >
                  <TableCell
                    sx={{
                      fontWeight: "bold",
                      textAlign: "center",
                      width: "10vw",
                    }}
                  >
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{
                        bgcolor: "#156E2D",
                        "&:hover": {
                          backgroundColor: "#11AF22",
                        },
                        fontWeight: 800,
                        width: "100%",
                        height: "100%",
                        fontSize: "1.5vh", // 12px converted to vh
                        maxHeight:
                          "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px ) / 6 - 0.92vh)", // Subtract padding
                        overflow: "hidden",
                      }}
                      onClick={() => handleCellClick(null, null)}
                      // disabled={
                      //   !(
                      //     (caseSummary?.totalNewCase ?? 0) +
                      //     (caseSummary?.totalOpenedCase ?? 0) +
                      //     (caseSummary.totalInProgressCase ?? 0) +
                      //     (caseSummary.totalClosedCase ?? 0)
                      //   )
                      // }
                    >
                      See All Cases
                    </Button>
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{
                      fontSize: "1.48vh", // 16px converted to vh
                      fontWeight: "700",
                      width: "15vw",
                    }}
                  >
                    <Button
                      variant="contained"
                      // disabled={(caseSummary?.totalNewCase ?? 0) <= 0}
                      color="primary"
                      sx={{
                        fontWeight: 800,
                        bgcolor: "#156E2D",
                        "&:hover": {
                          backgroundColor: "#11AF22",
                        },
                        width: "100%",
                        height: "100%",
                        fontSize: "1.5vh", // 12px converted to vh
                        maxHeight:
                          "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px ) / 6 - 0.92vh)",
                        overflow: "hidden",
                      }}
                      onClick={() => handleCellClick(null, "New")}
                    >
                      New
                    </Button>
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{
                      fontSize: "1.48vh", // 16px converted to vh
                      fontWeight: "700",
                      // cursor: "pointer",
                      width: "15vw",
                    }}
                  >
                    <Button
                      variant="contained"
                      // disabled={(caseSummary?.totalOpenedCase ?? 0) <= 0}
                      color="primary"
                      sx={{
                        bgcolor: "#156E2D",
                        fontWeight: 800,
                        width: "100%",
                        "&:hover": {
                          backgroundColor: "#11AF22",
                        },
                        height: "100%",
                        fontSize: "1.5vh", // 12px converted to vh
                        maxHeight:
                          "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px ) / 6 - 0.92vh)",
                        overflow: "hidden",
                      }}
                      onClick={() => handleCellClick(null, "Opened")}
                    >
                      OPENED
                    </Button>
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{
                      fontSize: "1.48vh", // 16px converted to vh
                      fontWeight: "700",
                      // cursor: "pointer",
                      width: "15vw",
                    }}
                  >
                    <Button
                      variant="contained"
                      color="primary"
                      // disabled={(caseSummary?.totalInProgressCase ?? 0) <= 0}
                      sx={{
                        bgcolor: "#156E2D",
                        "&:hover": {
                          backgroundColor: "#11AF22",
                        },
                        width: "100%",
                        fontWeight: 800,
                        height: "100%",
                        fontSize: "1.5vh", // 12px converted to vh
                        maxHeight:
                          "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px ) / 6 - 0.92vh)",
                        overflow: "hidden",
                      }}
                      onClick={() => handleCellClick(null, "In-Progress")}
                    >
                      IN PROGRESS
                    </Button>
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{
                      fontSize: "1.48vh", // 16px converted to vh
                      fontWeight: "700",
                      // cursor: "pointer",
                      width: "15vw",
                    }}
                  >
                    <Button
                      variant="contained"
                      color="primary"
                      // disabled={(caseSummary?.totalClosedCase ?? 0) <= 0}
                      sx={{
                        bgcolor: "#156E2D",
                        "&:hover": {
                          backgroundColor: "#11AF22",
                        },
                        fontWeight: 800,
                        width: "100%",
                        height: "100%",
                        fontSize: "1.5vh", // 12px converted to vh
                        maxHeight:
                          "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px ) / 6 - 0.92vh)",
                        overflow: "hidden",
                      }}
                      onClick={() => handleCellClick(null, "Closed")}
                    >
                      CLOSED
                    </Button>
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {gridData.map((row, rowIndex) => (
                  <TableRow
                    key={rowIndex}
                    sx={{
                      height:
                        "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px) / 6)",
                      maxHeight:
                        "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px ) / 6)",
                      "& .MuiTableCell-root": {
                        padding: "0.46vh", // 5px converted to vh
                        overflow: "hidden",
                        height:
                          "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px ) / 6)",
                        maxHeight:
                          "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px) / 6)",
                        borderBottom: "0px !important",
                        backgroundColor: "#FAFAFA",
                      },
                    }}
                  >
                    <TableCell
                      sx={{
                        textAlign: "center",
                        // cursor: "pointer",
                        width: "10vw",
                        backgroundColor: "#FAFAFA",
                      }}
                    >
                      <Button
                        onClick={() => handleCellClick(row.priority, null)}
                        // disabled={
                        //   !row.values.reduce(
                        //     (acc, ele) => acc + (isNaN(ele) ? 0 : ele),
                        //     0
                        //   )
                        // }
                        sx={{
                          fontWeight: "bold",
                          width: "100%",
                          height: "100%",
                          "&:hover": {
                            background: `linear-gradient(0deg, rgba(0, 0, 0, 0.20) 0%, rgba(0, 0, 0, 0.20) 100%), ${
                              colorP[row.priority]
                            }`,
                          },
                          "&:disabled": {
                            backgroundColor: "#D7D7D7",
                            color: "#777777",
                            border: "1px solid #e0e0e0",
                            cursor: "not-allowed",
                            opacity: 0.6,
                          },
                          textTransform: "none",
                          background: colorP[row.priority],
                          color: "#fff",
                          fontSize: "1.5vh", // 14px converted to vh
                          fontWeight: 800,
                          maxHeight:
                            "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px ) / 6 - 0.92vh)",
                          overflow: "hidden",
                        }}
                      >
                        {row.priority}
                      </Button>
                    </TableCell>

                    {row.values.map((value, colIndex) => {
                      const status = ["New", "Opened", "In-Progress", "Closed"];
                      return (
                        <TableCell
                          key={colIndex}
                          align="center"
                          sx={{
                            width: "15vw",
                          }}
                        >
                          <Button
                            disabled={value <= 0 || value === "NA"}
                            onClick={() =>
                              handleCellClick(row.priority, status[colIndex])
                            }
                            sx={{
                              backgroundColor: "#F1F1F1",
                              cursor: "pointer",
                              "&:hover": {
                                backgroundColor: "#CCCCCC",
                              },
                              "&:disabled": {
                                backgroundColor: "#FFFFFF",
                                color: "#313131",
                                cursor: "not-allowed",
                                opacity: 0.6,
                              },
                              fontWeight: "bold",
                              border: "1px solid #D8D8D8",
                              width: "100%",
                              height: "100%",
                              fontSize: "1.5vh",
                              maxHeight:
                                "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px ) / 6 - 0.92vh)",
                              overflow: "hidden",
                              color: "black",
                            }}
                          >
                            {value || 0}
                          </Button>
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
        <div
          style={{
            height: "4.63vh", // 50px converted to vh
            marginTop: "1.39vh", // 15px converted to vh
            borderRadius: "0.52vw", // 10px converted to vw
            overflow: "hidden",
            display: "flex",
          }}
        >
          <div
            style={{
              height: "100%",
              width: "4.58vw", // 88px converted to vw
              paddingInline: "0.78vw", // 15px converted to vw
              paddingBlock: "0.46vh", // 5px converted to vh
              background: "#757575",
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: "0.42vw", // 8px converted to vw
            }}
          >
            {/* <img
              src={calenderInfoIcon}
              style={{
                height: "auto",
                width: "auto",
                maxHeight: "2vh", // Optional: limit icon size
                maxWidth: "1.04vw", // Optional: limit icon size
              }}
            /> */}
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15.75 12C15.75 12.1989 15.671 12.3897 15.5303 12.5303C15.3897 12.671 15.1989 12.75 15 12.75H9C8.80109 12.75 8.61032 12.671 8.46967 12.5303C8.32902 12.3897 8.25 12.1989 8.25 12C8.25 11.8011 8.32902 11.6103 8.46967 11.4697C8.61032 11.329 8.80109 11.25 9 11.25H15C15.1989 11.25 15.3897 11.329 15.5303 11.4697C15.671 11.6103 15.75 11.8011 15.75 12ZM15 14.25H9C8.80109 14.25 8.61032 14.329 8.46967 14.4697C8.32902 14.6103 8.25 14.8011 8.25 15C8.25 15.1989 8.32902 15.3897 8.46967 15.5303C8.61032 15.671 8.80109 15.75 9 15.75H15C15.1989 15.75 15.3897 15.671 15.5303 15.5303C15.671 15.3897 15.75 15.1989 15.75 15C15.75 14.8011 15.671 14.6103 15.5303 14.4697C15.3897 14.329 15.1989 14.25 15 14.25ZM20.25 3.75V18.75C20.25 19.5456 19.9339 20.3087 19.3713 20.8713C18.8087 21.4339 18.0456 21.75 17.25 21.75H6.75C5.95435 21.75 5.19129 21.4339 4.62868 20.8713C4.06607 20.3087 3.75 19.5456 3.75 18.75V3.75C3.75 3.55109 3.82902 3.36032 3.96967 3.21967C4.11032 3.07902 4.30109 3 4.5 3H6.75V2.25C6.75 2.05109 6.82902 1.86032 6.96967 1.71967C7.11032 1.57902 7.30109 1.5 7.5 1.5C7.69891 1.5 7.88968 1.57902 8.03033 1.71967C8.17098 1.86032 8.25 2.05109 8.25 2.25V3H11.25V2.25C11.25 2.05109 11.329 1.86032 11.4697 1.71967C11.6103 1.57902 11.8011 1.5 12 1.5C12.1989 1.5 12.3897 1.57902 12.5303 1.71967C12.671 1.86032 12.75 2.05109 12.75 2.25V3H15.75V2.25C15.75 2.05109 15.829 1.86032 15.9697 1.71967C16.1103 1.57902 16.3011 1.5 16.5 1.5C16.6989 1.5 16.8897 1.57902 17.0303 1.71967C17.171 1.86032 17.25 2.05109 17.25 2.25V3H19.5C19.6989 3 19.8897 3.07902 20.0303 3.21967C20.171 3.36032 20.25 3.55109 20.25 3.75ZM18.75 4.5H17.25V5.25C17.25 5.44891 17.171 5.63968 17.0303 5.78033C16.8897 5.92098 16.6989 6 16.5 6C16.3011 6 16.1103 5.92098 15.9697 5.78033C15.829 5.63968 15.75 5.44891 15.75 5.25V4.5H12.75V5.25C12.75 5.44891 12.671 5.63968 12.5303 5.78033C12.3897 5.92098 12.1989 6 12 6C11.8011 6 11.6103 5.92098 11.4697 5.78033C11.329 5.63968 11.25 5.44891 11.25 5.25V4.5H8.25V5.25C8.25 5.44891 8.17098 5.63968 8.03033 5.78033C7.88968 5.92098 7.69891 6 7.5 6C7.30109 6 7.11032 5.92098 6.96967 5.78033C6.82902 5.63968 6.75 5.44891 6.75 5.25V4.5H5.25V18.75C5.25 19.1478 5.40804 19.5294 5.68934 19.8107C5.97064 20.092 6.35218 20.25 6.75 20.25H17.25C17.6478 20.25 18.0294 20.092 18.3107 19.8107C18.592 19.5294 18.75 19.1478 18.75 18.75V4.5Z"
                fill="white"
              />
            </svg>

            <p
              style={{
                fontSize: "1.5vh", // 14px converted to vh
                color: "#ffffff",
                margin: "0", // Remove default margins
              }}
            >
              Info
            </p>
          </div>
          <div
            style={{
              border: "1px solid #DEDEDE",
              flexGrow: 1,
              borderRadius: "0 0.52vw 0.52vw 0", // 10px converted to vw
              padding: "0.46vh", // 5px converted to vh,
              overflow: "hidden",
              backgroundColor: "#FFFFFF",
              // paddingLeft:'0.5vw',
              position: "relative",
            }}
          >
            <ul
              className="myList"
              style={{
                margin: "0",
                color: "#3C4043",
                // marginTop: "-0.19vh", // -2px converted to vh,
                backgroundColor: "#FFFFFF",
                width: "100%",
                position: "absolute",
                top: "10%",
                left: "1%",
              }}
            >
              {[
                "P1 & P5 are not actionable.",
                "P2, P3 P4 can be configured.",
                "The Severity of the Risk moves from P1 High Risk cases to P5 Low risk Cases.",
              ].map((ele, index) => (
                <li
                  key={index} // Added missing key prop
                  style={{
                    textAlign: "left",
                    fontSize: "1.02vh", // 11px converted to vh
                    margin: "0px",
                    paddingLeft: "0px",
                    color: "#838383",
                  }}
                >
                  <em>{ele}</em>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <img
          src={bargadLogoTransparent}
          style={{
            position: "absolute",
            bottom: "-3%",
            right: "0%",
            height: "1.57vh",
          }}
        />
      </Box>
    </Box>
  );
}
