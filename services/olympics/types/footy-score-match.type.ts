export interface FootyScoresMatch {
  _id: string;
  competition: {
    name: string;
    season: string;
    round: string;
  };
  venue: {
    name: string;
    city: string;
  };
  kickoff: string;
  status: string;
  teams: {
    home: string;
    away: string;
  };
  score: {
    home: number;
    away: number;
    halfTime: {
      home: number;
      away: number;
    };
  };
  scorers: FootyScoresScorer[];
  lineups: {
    home: FootyScoresLineup;
    away: FootyScoresLineup;
  };
}

export interface FootyScoresScorer {
  team: string;
  player: string;
  minute: number | string;
  assist: string | undefined;
  type: string;
}

export interface FootyScoresLineup {
  team: string;
  formation: string | null;
  coach: string | null;
  startingXI: FootyScoresPlayer[];
  bench: FootyScoresPlayer[];
}

export interface FootyScoresPlayer {
  name: string;
  number: number;
  position: string;
}
