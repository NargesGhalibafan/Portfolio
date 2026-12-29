import {hida} from "./case-studies/hida";
import {aukacore} from "./case-studies/aukacore";
import {odinmatrix} from "./case-studies/odinmatrix";
import {oozun, oozunCampaignScreen} from "./case-studies/oozun";
import {pomeai} from "./case-studies/pome-ai";
import {pakaRecruiting} from "./case-studies/paka-recruiting";
import type {CaseChapter, CaseMedia, CaseStudy} from "@/types";

export const interfaceProjects: {study: CaseStudy; chapter?: CaseChapter["id"]; cover?: CaseMedia}[] = [
  {study: oozun, chapter: "business", cover: oozunCampaignScreen},
  {study: hida},
  {study: pomeai, chapter: "solution"},
  {study: aukacore, chapter: "solution"},
  {study: odinmatrix, chapter: "solution"}
];

export const caseStudies = [...interfaceProjects.map(({study}) => study), pakaRecruiting];
