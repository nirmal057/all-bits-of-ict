import type { Paper } from "../../types";
import { paper2011_p1 } from "./2011-p1";
import { paper2011_p2 } from "./2011-p2";
import { paper2012_p1 } from "./2012-p1";
import { paper2012_p2 } from "./2012-p2";
import { paper2014 } from "./2014";
import { paper2015 } from "./2015";
import { paper2017 } from "./2017";
import { paper2018 } from "./2018";
import { paper2019 } from "./2019";
import { paper2020 } from "./2020";
import { paper2021 } from "./2021";
import { paper2022_p1 } from "./2022-p1";
import { paper2022_p2 } from "./2022-p2";
import { paper2023 } from "./2023";
import { paper2023_p2 } from "./2023-p2";
import { paper2024_p1 } from "./2024-p1";
import { paper2024_p2 } from "./2024-p2";
import { modelPaper1 } from "./model-paper-1";

export const pastPapers: Paper[] = [
    paper2011_p1,
    paper2011_p2,
    paper2012_p1,
    paper2012_p2,
    paper2014,
    paper2015,
    paper2017,
    paper2018,
    paper2019,
    paper2020,
    paper2021,
    paper2022_p1,
    paper2022_p2,
    paper2023,
    paper2023_p2,
    paper2024_p1,
    paper2024_p2,
].sort((a, b) => b.year - a.year);
  
