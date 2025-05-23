export interface CaseSummaryDto {
  id: number;
  darkRedNew: number;
  darkRedOpened: number;
  darkRedInProgress: number;
  darkRedClosed: number;

  redNew: number;
  redOpened: number;
  redInProgress: number;
  redClosed: number;

  amberNew: number;
  amberOpened: number;
  amberInProgress: number;
  amberClosed: number;

  greenNew: number;
  greenOpened: number;
  greenInProgress: number;
  greenClosed: number;

  lightGreenNew: number;
  lightGreenOpened: number;
  lightGreenInProgress: number;
  lightGreenClosed: number;

  totalNewCase: number;
  totalOpenedCase: number;
  totalInProgressCase: number;
  totalClosedCase: number;
}
