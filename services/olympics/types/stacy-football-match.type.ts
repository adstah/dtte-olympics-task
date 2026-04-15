export interface ScheduleListResponse {
  schedules: ScheduleEntry[];
}

export interface ScheduleEntry {
  code: string;
  order: number;
  unitNum?: string;
  startDate: string;
  endDate: string;
  hideStartDate: boolean;
  start?: StartEntry[];
  status: { code: string; description: string };
  venue: {
    description: string;
    longDescription: string;
    isCompetition: boolean;
    inOutDoor: string;
  };
  location: {
    description: string;
    longDescription: string;
    shortDescription: string;
    locationOrder: number;
  };
  result?: { status: { code: string; description: string } };
}

export interface StartEntry {
  sortOrder: number;
  startOrder: number;
  teamCode: string;
  participant: {
    __typename: string;
    code: string;
    name: string;
    shortName: string;
    teamType: string;
    organisation: {
      code: string;
      description: string;
      longDescription: string;
    };
  };
}

export interface MatchResultResponse {
  positions?: { code: string; description: string }[];
  results: MatchResults;
}

export interface MatchResults {
  date: string;
  eventUnitCode: string;
  eventUnit: {
    description: string;
    shortDescription: string;
    longDescription: string;
    phase: { order: string };
  };
  status: { code: string; description: string };
  schedule: {
    startDate: string;
    endDate: string;
    status: { code: string; description: string };
    venue: { description: string; longDescription: string };
    location: {
      description: string;
      longDescription: string;
      shortDescription: string;
    };
  };
  periods: ResultPeriod[];
  items: ResultItem[];
  playByPlay: PlayByPlayPeriod[];
  officials: Official[];
}

export interface ResultPeriod {
  p_code: string;
  home: { score: string; periodScore?: string };
  away: { score: string; periodScore?: string };
}

export interface ResultItem {
  sortOrder: number;
  startSortOrder: number;
  startOrder: string;
  itemType: string;
  resultWLT: string;
  resultType: string;
  resultData: string;
  resultDataText: string;
  teamCode: string;
  participant: {
    code: string;
    name: string;
    shortName: string;
    __typename: string;
    teamType: string;
    organisation: {
      type: string;
      code: string;
      description: string;
      longDescription: string;
    };
  };
  teamCoaches?: TeamCoach[];
  teamAthletes?: TeamAthlete[];
  eventUnitEntries: EventUnitEntry[];
}

export interface EventUnitEntry {
  eue_code: string;
  eue_type: string;
  eue_value: string;
  eue_pos?: string;
}

export interface TeamCoach {
  order: number;
  function: { functionCode: string; description: string };
  coach: {
    code: string;
    familyName: string;
    givenName: string;
    name: string;
    shortName: string;
    __typename: string;
  };
}

export interface TeamAthlete {
  order: number;
  startSortOrder: number;
  bib: string;
  participantCode: string;
  athlete: {
    code: string;
    name: string;
    shortName: string;
    TVName: string;
    givenName: string;
    familyName: string;
    __typename: string;
    registeredEvents?: {
      code: string;
      eventEntries: { ee_value: string; ee_code: string }[];
    }[];
  };
  eventUnitEntries: EventUnitEntry[];
}

export interface PlayByPlayPeriod {
  subcode: string;
  actions: PlayByPlayAction[];
}

export interface PlayByPlayAction {
  pbpa_period: string;
  pbpa_id: string;
  pbpa_order: number;
  pbpa_Action: string;
  pbpa_When: string;
  pbpa_Result?: string;
  pbpa_ScoreH?: string;
  pbpa_ScoreA?: string;
  pbpa_Comment?: string;
  competitors?: PlayByPlayCompetitor[];
}

export interface PlayByPlayCompetitor {
  pbpc_code: string;
  pbpc_order: number;
  pbpc_type: string;
  athletes?: PlayByPlayAthlete[];
}

export interface PlayByPlayAthlete {
  pbpat_code: string;
  pbpat_order: string;
  pbpat_bib: string;
  pbpat_role?: string;
}

export interface Official {
  order: number;
  function: { functionCode: string; description: string };
  official: {
    code: string;
    name: string;
    givenName: string;
    familyName: string;
    __typename: string;
  };
}
