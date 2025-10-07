import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
} from "@mui/material";

import RuleEngineGreen from "../../Assests/RuleEngineGreen.svg";
import bargadLogoTransparent from "../../Assests/bargadLogoTransparent.svg";
import SliderTabButton from "../../Components/RuleEngine/TabSwitch";

const CaseSummaryView = ({ statusData, gridData, handleCellClick, colorP }) => {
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
          {statusData.map((status) => (
            <div
              key={status.label}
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
                sx={{
                  padding: "0.93vh 1.56vw",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "left",
                  justifyContent: "center",
                  gap: "0px",
                  textAlign: "left",
                  backgroundImage:
                    "linear-gradient(to bottom, #1B8C3A , #16B040)",
                  borderRadius: "1.26vh",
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
                    gap: "0.26vw",
                    alignItems: "center",
                  }}
                >
                  {status.icon}
                  <p
                    style={{
                      fontSize: "2.22vh",
                      marginBlock: "0px",
                      marginBottom: "0.46vh",
                      fontWeight: 600,
                    }}
                  >
                    {status.label || "label"}
                  </p>
                </div>
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: "2.96vh",
                    fontWeight: "700",
                    marginLeft: "0.65vw",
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
          <TableContainer
            sx={{
              height:
                "calc(82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px)",
              maxHeight:
                "calc(82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px)",
              overflow: "hidden",
              border: "none !important",
              paddingBottom: "10px",
            }}
            component={Box}
          >
            <Table
              sx={{
                height: "100%",
                minWidth: "100%",
                tableLayout: "fixed",
                border: "none !important",
              }}
              stickyHeader
            >
              <TableHead>
                <TableRow
                  sx={{
                    height:
                      "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px) / 6)",
                    "& .MuiTableCell-root": {
                      padding: "0.46vh",
                      backgroundColor: "#FAFAFA",
                      overflow: "hidden",
                      height:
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
                        "&:hover": { backgroundColor: "#11AF22" },
                        fontWeight: 800,
                        width: "100%",
                        height: "100%",
                        fontSize: "1.5vh",
                      }}
                      onClick={() => handleCellClick(null, null)}
                    >
                      See All Cases
                    </Button>
                  </TableCell>
                  {["New", "Opened", "In-Progress", "Closed"].map((status) => (
                    <TableCell
                      key={status}
                      align="center"
                      sx={{
                        fontSize: "1.48vh",
                        fontWeight: "700",
                        width: "15vw",
                      }}
                    >
                      <Button
                        variant="contained"
                        color="primary"
                        sx={{
                          bgcolor: "#156E2D",
                          "&:hover": { backgroundColor: "#11AF22" },
                          fontWeight: 800,
                          width: "100%",
                          height: "100%",
                          fontSize: "1.5vh",
                        }}
                        onClick={() => handleCellClick(null, status)}
                      >
                        {status.toUpperCase()}
                      </Button>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {gridData.map((row) => (
                  <TableRow
                    key={row.priority}
                    sx={{
                      height:
                        "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px) / 6)",
                      "& .MuiTableCell-root": {
                        padding: "0.46vh",
                        overflow: "hidden",
                        height:
                          "calc((82vh - 5.5vh - 3.8vh - 3.5vh - 10px - 2.1vh - 10px - 1vh - 13.5vh - 8vh - 3vh - 7px) / 6)",
                        borderBottom: "0px !important",
                        backgroundColor: "#FAFAFA",
                      },
                    }}
                  >
                    <TableCell sx={{ textAlign: "center", width: "10vw" }}>
                      <Button
                        onClick={() => handleCellClick(row.priority, null)}
                        sx={{
                          fontWeight: "bold",
                          width: "100%",
                          height: "100%",
                          "&:hover": {
                            background: `linear-gradient(0deg, rgba(0, 0, 0, 0.20) 0%, rgba(0, 0, 0, 0.20) 100%), ${colorP[row.priority]}`,
                          },
                          textTransform: "none",
                          background: colorP[row.priority],
                          color: "#fff",
                          fontSize: "1.5vh",
                          fontWeight: 800,
                        }}
                      >
                        {row.priority}
                      </Button>
                    </TableCell>
                    {row.values.map((value, colIndex) => {
                      const statusMap = [
                        "New",
                        "Opened",
                        "In-Progress",
                        "Closed",
                      ];
                      return (
                        <TableCell
                          key={colIndex}
                          align="center"
                          sx={{ width: "15vw" }}
                        >
                          <Button
                            disabled={!value || value === "NA"}
                            onClick={() =>
                              handleCellClick(row.priority, statusMap[colIndex])
                            }
                            sx={{
                              backgroundColor: "#F1F1F1",
                              cursor: "pointer",
                              "&:hover": { backgroundColor: "#CCCCCC" },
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
                              color: "black",
                            }}
                          >
                            {value ?? 0}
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
            height: "4.63vh",
            marginTop: "1.39vh",
            borderRadius: "0.52vw",
            overflow: "hidden",
            display: "flex",
          }}
        >
          <div
            style={{
              height: "100%",
              width: "4.58vw",
              paddingInline: "0.78vw",
              paddingBlock: "0.46vh",
              background: "#757575",
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: "0.42vw",
            }}
          >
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
            <p style={{ fontSize: "1.5vh", color: "#ffffff", margin: "0" }}>
              Info
            </p>
          </div>
          <div
            style={{
              border: "1px solid #DEDEDE",
              flexGrow: 1,
              borderRadius: "0 0.52vw 0.52vw 0",
              padding: "0.46vh",
              overflow: "hidden",
              backgroundColor: "#FFFFFF",
              position: "relative",
            }}
          >
            <ul
              style={{
                margin: "0",
                color: "#3C4043",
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
                  key={index}
                  style={{
                    textAlign: "left",
                    fontSize: "1.02vh",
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
          alt="Bargad Logo"
        />
      </Box>
    </Box>
  );
};

export default CaseSummaryView;
