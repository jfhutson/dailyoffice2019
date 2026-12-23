/*
  Diocesan cycles of prayer
  =========================
  Cycles published by dioceses of the Anglican Church in North America: the
  congregations, clergy and ministries to pray for each week or each day.
  MyIntercessions.vue shows the one the reader chooses (`dioceseCycle` in
  helpers/intercessions.js) after the ACNA Cycle of Prayer and above the
  reader's own list.

  Each diocese has:
    key      kept in the reader's settings, so don't change it
    name     as in "the Diocese of Pittsburgh"
    bishop   follows "Bless our" in the prayer
    source   the diocese's page (or file) that offers the cycle
    every    'week': entries are listed by Sunday, kept until the Saturday after
             'day': entries are for that day only
    entries  what follows "we pray for", by date

  Only what a diocese has published is here, so each one ends on its own date.
  When a diocese publishes its next cycle, add the entries. After the last one,
  the diocese is no longer offered and nothing is shown in the office.

  Published, but not here (December 2026):
    Cascadia         cascadiadiocese.org/prayer (2026 only; no 2027 cycle yet)
    the Carolinas    adoc.church/diocesan-cycle-of-prayer (2026 only)
    Canada           dioceseofcanada.ca/prayer-resources (a month at a time)
    Upper Midwest    midwestanglican.org (days of the month, from January 2022)
    South Carolina   adosc.org/resources/ministry-resources/prayer-calendar
    Quincy           dioceseofquincy.org/monthly-prayer-cycle
    Central States   rec-dcs.org
*/
import { dayKey } from '@/helpers/intercessions';

export const DIOCESES = [
  {
    // https://fwanglican.org/wp-content/uploads/2026/11/12-Cycle-of-Prayer-2026.pdf
    // https://fwanglican.org/wp-content/uploads/2026/12/01-Cycle-of-Prayer-2027-3.pdf
    // (the "Diocesan Cycle of Prayer" column; a new file each month)
    key: 'fort-worth',
    name: 'Diocese of Fort Worth',
    bishop: 'Bishop Ryan',
    source: 'https://fwanglican.org/cycles-of-prayer/',
    every: 'day',
    entries: {
      '2026-12-01':
        'St. Matthias, Dallas: for Travis Province, Rector; and Ivor Kraft and Ronald McCrary, Assistants',
      '2026-12-02': 'Holy Trinity, Eastland: for Bill Bloodgood, Supply Priest',
      '2026-12-03': 'St. Nicholas, Elgin: for Adam Gosnell, Priest in Charge',
      '2026-12-04':
        'All Saints, Fort Worth: for Darryl Pigeon, Rector; and Zeke Rogers, Assistant',
      '2026-12-05': 'Christ the King, Fort Worth: for Ken Dean, Interim',
      '2026-12-06':
        'Christ the Redeemer, Fort Worth: for Chris Culpepper, Rector; and Carl Harkins Jr., Deacon',
      '2026-12-07':
        'the Church of the Holy Apostles, Fort Worth: for Jeff Poirot, Rector; and Jim Stubblefield, Deacon',
      '2026-12-08': 'Iglesia San Juan, Fort Worth: for Salvador Ordonez, Vicar',
      '2026-12-09':
        'Iglesia San Miguel, Fort Worth: for Sergio Diaz, Rector; and Burton Shadow, Assistant',
      '2026-12-10':
        'St. Andrew, Fort Worth: for Brent Christian, Rector; John Kalimi, Assisting; and KC Lopez, Associate',
      '2026-12-11': 'St. Anne, Fort Worth: for DeWayne Adams, Priest-in-Charge',
      '2026-12-12':
        'St. Barnabas the Apostle, Fort Worth: for John Allen, Rector; and Greg McBrayer, Assisting',
      '2026-12-13':
        'St. John, Fort Worth: for Sam Wilgus, Rector; and Jacob Hootman, Curate',
      '2026-12-14':
        'the Church of St. Simon of Cyrene, Fort Worth: for Daniel Macias, Deacon',
      '2026-12-15': 'St. Paul, Gainesville: for Jeffrey Stubbs, Rector',
      '2026-12-16':
        'Light of Christ, Georgetown: for Kurt Hein, Rector; Bishop Lawrence Dena, Assisting; and John Brewer, Deacon',
      '2026-12-17':
        'Cross of Christ, Glen Rose: for Christopher Seal and Stuart Smith, Supply Priests; and Mary Collier, Deacon',
      '2026-12-18': 'the Church of the Holy Spirit, Graham',
      '2026-12-19':
        'Good Shepherd, Granbury: for Rogers Meredith, Priest in Charge',
      '2026-12-20':
        'St. Mary, Hillsboro, and Our Lady of the Lake, Laguna Park: for Michael Heidt, Vicar; and Luis Banda, Assistant',
      '2026-12-21': 'St. Alban, Hubbard: for Bill Bloodgood, Supply Priest',
      '2026-12-22':
        'St. Stephen, Hurst: for Terry Gatwood, Rector; and Mark Cromartie, Deacon',
      '2026-12-23': 'St. Thomas, Jacksboro',
      '2026-12-24':
        'St. Michael and All Angels, Kerrville: for Dan Jones, Rector',
      '2026-12-25':
        'the Church of St. Gregory the Great, Mansfield: for Alan Horton, Rector',
      '2026-12-26': 'St. Timothy, Marshall: for Sean Duncan, Rector',
      '2026-12-27':
        'Christ Church, Midland: for Andrew Petta, Rector; Andrew Brummett, Associate; Billy Wint, Curate; and Joe Cumbest Jr., Deacon',
      '2026-12-28':
        'St. Luke, Mineral Wells: for Randall Foster, Vicar; and Steve Watson, Deacon',
      '2026-12-29': 'All Saints, Monroe, Louisiana: for Jeramy Jenson, Rector',
      '2026-12-30': 'St. Peter by the Lake, Possum Kingdom',
      '2026-12-31':
        'Iglesia Santa Maria, Richland Hills: for Mario Hauttecouer, Priest-in-Charge',
      '2027-01-01':
        'St. Laurence, Southlake: for John Jordan, Rector; Matthew Rogers, Bob Young, and Scott Wilson, Assistants; Shawn Newsome, Deacon; and Bill Crary, Rector Emeritus',
      '2027-01-02': 'St. Clare, Stephenville: for Tim Taylor, Priest in Charge',
      '2027-01-03':
        'Christ Church, Waco: for Jeff Logan, Interim; Andrew Hollinger, Curate; and Thomas Hunter, Deacon',
      '2027-01-04': 'All Saints, Weatherford: for Bill Estes, Rector',
      '2027-01-05':
        'the Church of the Good Shepherd, Wichita Falls: for Elmer Miguel, Rector',
      '2027-01-06':
        'St. Francis of Assisi, Willow Park: for Jonathan Mohler, Rector',
      '2027-01-07':
        'Ascension and St. Mark, Wise County: for Keith Roberson, Vicar',
      '2027-01-08':
        'the Diocese of Fort Worth: for Ryan S. Reed, Bishop; Keith L. Ackerman and Kevin Allen, Assisting Bishops; and the Diocesan Staff',
      '2027-01-09': 'the Commissions and Committees of the Diocese',
      '2027-01-10': 'Camp Crucis, Granbury',
      '2027-01-11':
        'Student Ministries at Baylor, A&M, TCU, Tarleton State, UNT, and UT Arlington',
      '2027-01-12':
        'our Retired and Non-Parochial Clergy, and for William Wantland, Bishop',
      '2027-01-13': 'our Seminarians: for Nathan Beyer and Patrick Estes',
      '2027-01-14': 'Holy Cross, Abilene: for Bryan Stewart, Vicar',
      '2027-01-15': 'St. Anthony of Padua, Alvarado',
      '2027-01-16':
        'St. Alban, Arlington: for Joseph Francis, Rector; John Phelps, Associate; and Stanley Maneikis, Honorary Associate',
      '2027-01-17': 'St. Mark, Arlington: for Sandy Herrmann, Interim',
      '2027-01-18':
        'St. Peter and St. Paul, Arlington: for Andrew Thebeau, Rector',
      '2027-01-19': 'St. Francis, Austin: for Aaron Cappucci, Rector',
      '2027-01-20':
        'St. Vincent Cathedral, Bedford: for Mark Polley, Dean; and John Heffron, Assisting',
      '2027-01-21': 'St. Patrick, Bowie: for Ken Mackenzie, Supply Priest',
      '2027-01-22': 'St. Andrew, Breckenridge: for Donald Sackett, Rector',
      '2027-01-23': 'St. John, Brownwood: for Michael Mobley, Rector',
      '2027-01-24':
        'the Church of St. John the Divine, Burkburnett: for Steven Balog, Vicar',
      '2027-01-25':
        'the Church of the Holy Comforter, Cleburne: for Cooper Morelock, Rector',
      '2027-01-26':
        'the Church of the Incarnation, College Station: for Greg Crosthwait, Rector',
      '2027-01-27':
        'St. Matthew, Comanche; Trinity, Dublin; and St. Mary, Hamilton: for Noy Sparks, Priest-in-Charge',
      '2027-01-28':
        'St. Francis, Dallas: for Timothy Matkin, Rector; and Ed Jarrett, Assisting',
      '2027-01-29':
        'St. Matthias, Dallas: for Travis Province, Rector; and Ivor Kraft and Ronald McCrary, Assistants',
      '2027-01-30': 'Holy Trinity, Eastland: for Bill Bloodgood, Supply Priest',
      '2027-01-31': 'St. Nicholas, Elgin: for Adam Gosnell, Priest in Charge',
    },
  },
  {
    // The two-month prayer lists for November 2026 to February 2027.
    key: 'living-word',
    name: 'Anglican Diocese of the Living Word',
    bishop: 'Bishops Julian and Marc',
    source: 'https://www.adlw.org/connect/pray',
    every: 'week',
    entries: {
      '2026-11-01':
        'Christ Church New York City, New York, New York, its lay leadership and rector search; for volunteers in our churches; and, in other ministries and chaplaincies, for Deacon Tyler VanFossen',
      '2026-11-08':
        "the Church of the Resurrection, Huntington, West Virginia: for the Rev. Jonathon Wylie and the Rev. Canon Matt Mahan; for women's ministry leaders; and, in other ministries and chaplaincies, for the Rev. Steele Brand",
      '2026-11-15':
        'Emmanuel Anglican Church, New York, New York: for the Rev. Canon Jim Salladin and the Rev. Clint Werezak; for worship leaders and music ministry; and, in other ministries and chaplaincies, for the Rev. Canon Neal Brown',
      '2026-11-22':
        'Emmanuel Anglican Church, Ashland, Ohio: for the Rev. Adam Carrington; for youth ministry and youth pastors; and, in other ministries and chaplaincies, for the Ven. David Collum',
      '2026-11-29':
        'Glory of God Anglican Church, Cocoa, Florida: for the Rev. Paul Young and Deacon Tyler Bauer; for the staff team and diocesan officials; and, in other ministries and chaplaincies, for the Ven. Alan Crippen',
      '2026-12-06':
        'Holy Cross Anglican Church, Virginia Beach, Virginia: for the Rev. Greg Hardy; for the leadership and staff of the ACNA; and, in other ministries and chaplaincies, for the Rev. Jim Ferguson',
      '2026-12-13':
        'Holy Redeemer Anglican Church, Greenwich, New York: for the Rev. Matt Baker; for the ACNA bishops; and, in other ministries and chaplaincies, for the Ven. Joel Grigg',
      '2026-12-20':
        "Holy Trinity Anglican Church, Plainville, Connecticut: for the Rev. James Mor; for the children and leaders of children's ministry; and, in other ministries and chaplaincies, for the Rev. Godsgift Igbinai",
      '2026-12-27':
        'Holy Trinity Anglican Church, Austell, Georgia: for Deacon Stephen Obeng, Deacon Chidi Okafor, and Deacon Philomena Onoyona; for church administrators and staff; and, in other ministries and chaplaincies, for the Rev. Canon Henry Jansma',
      '2027-01-03':
        'Holy Trinity Parish, Hillsdale, Michigan: for the Rev. Jady Koch; for church planting and church planters; and, in other ministries and chaplaincies, for Deacon Barbara Jansma',
      '2027-01-10':
        'Princeton Anglican Church, Princeton, New Jersey: for the Rev. Clifford Swartz; for widows and widowers; and, in other ministries and chaplaincies, for the Rev. Canon John Jorden',
      '2027-01-17':
        'Redeemer Anglican Church, Annapolis, Maryland: for the Rev. Steve Wishart; for evangelism and outreach ministry; and, in other ministries and chaplaincies, for the Rev. Bruce Mason',
      '2027-01-24':
        'Restoration Anglican Church, Miami, Florida: for the Ven. Jorge Finlay, the Rev. Juan Finlay, Deacon Tommie Davis, and Deacon David Montes; for GAFCON ministry and partners; and, in other ministries and chaplaincies, for the Rev. Andrew McGinley',
      '2027-01-31':
        'Resurrection Anglican Church, Wallingford, Connecticut: for the Rev. Canon Moses Aderibole; for healing and counseling ministries; and, in other ministries and chaplaincies, for the Rev. Matt Miller',
      '2027-02-07':
        "St. Andrew's Anglican Church, Endicott, New York: for the Rev. Bob Carlson; for inactive and retired clergy; and, in other ministries and chaplaincies, for the Rev. John Onstott",
      '2027-02-14':
        "St. Augustine's Anglican Church, Westerville, Ohio: for the Ven. Jeff Hunt, the Rev. Philip Sang, and the Rev. Deacon Kent Green; for men's ministry leaders; and, in other ministries and chaplaincies, for the Rev. Adam Rick",
      '2027-02-21':
        'St. Augustine of Canterbury, Leesburg, Virginia: for the Ven. Will Wilson; for military and civilian chaplains; and, in other ministries and chaplaincies, for Deacon Herman Roark',
      '2027-02-28':
        "St. Brendan's Anglican Mission, Southwest Harbor, Maine: for the Rev. Clay Gilley; for ministries to the homeless and the poor; and, in other ministries and chaplaincies, for the Rt. Rev. Bill Sloane",
    },
  },
  {
    // The sheet behind "View Prayer Calendar": two congregations each Sunday.
    key: 'mid-atlantic',
    name: 'Diocese of the Mid-Atlantic',
    bishop: 'Bishop Chris',
    source:
      'https://www.anglicandoma.org/cycle-of-prayer-for-congregations-and-missions',
    every: 'week',
    entries: {
      '2026-10-11':
        "Resurrection Church, Emporia, Virginia; and Shepherd's Heart Anglican Church, Fairfax, Virginia",
      '2026-10-18':
        'St. Andrews Anglican Church, Frederick, Maryland; and St. Barnabas Anglican Church, a church plant in Towson, Maryland',
      '2026-10-25':
        "St. Brendan's in the City, Washington, DC; and St. Michael's Anglican Church, Haymarket, Virginia",
      '2026-11-01':
        'St. Thomas Anglican Church, Gainesville, Virginia; and The Falls Church Anglican, Falls Church, Virginia',
      '2026-11-08':
        'Trinity Church, Burke, Virginia; and Truro Anglican Church, Fairfax, Virginia',
      '2026-11-15':
        "All Saints' Church, Woodbridge, Virginia; and All Souls Anglican Church, Richmond, Virginia",
      '2026-11-22':
        'the Anglican Church of the Valley, Staunton, Virginia; and Chambersburg Anglican Fellowship, a church plant in Chambersburg, Pennsylvania',
      '2026-11-29':
        'Christ Anglican Church, Orange, Virginia; and Christ Church, Accokeek, Maryland',
      '2026-12-06':
        'Christ Church, Loudoun County, Virginia; and Christ Church Vienna, Vienna, Virginia',
      '2026-12-13':
        'Christ the King, Alexandria, Virginia; and Christ the Redeemer Anglican Church, Dillsburg, Pennsylvania',
      '2026-12-20':
        'Christ the Redeemer Church, Fairfax, Virginia; and Christ the Savior Church, Arbutus, Maryland',
      '2026-12-27':
        'the Church of the Apostles Anglican, Fairfax, Virginia; and the Church of the Epiphany, Chantilly, Virginia',
      '2027-01-03':
        'the Church of the Good Shepherd, Charlottesville, Virginia; and the Church of the Good Shepherd, Lynchburg, Virginia',
      '2027-01-10':
        'the Church of the Holy Spirit, Leesburg, Virginia; and the Church of the Messiah, Chesapeake, Virginia',
      '2027-01-17':
        'the Church of the Redeemer, Camden, North Carolina; and the Church of the Resurrection, Baltimore, Maryland',
      '2027-01-24':
        'Corpus Christi Anglican Church, Springfield, Virginia; and Grace Anglican Church, Purdy, Virginia',
      '2027-01-31':
        'Grace Anglican Church, Winchester, Virginia; and Holy Comforter Anglican Church, a church plant in Hyattsville, Maryland',
      '2027-02-07':
        'Immanuel Anglican Church, Manassas, Virginia; and Incarnation Anglican Church, Arlington, Virginia',
      '2027-02-14':
        'Incarnation Anglican Church, Williamsburg, Virginia; and the Korean Anglican Church in Maryland, Baltimore, Maryland',
      '2027-02-21':
        'Light of Christ Anglican Church, Heathsville, Virginia; and Redeemer Anglican Church, Richmond, Virginia',
      '2027-02-28':
        'Restoration Anglican Church, Arlington, Virginia; and Resurrection Anglican Church, Midlothian, Virginia',
      '2027-03-07':
        "Resurrection Church, Emporia, Virginia; and Shepherd's Heart Anglican Church, Fairfax, Virginia",
    },
  },
  {
    // The end of the 2026 cycle, then the 2027 cycle:
    // https://www.adpgh.org/wp-content/uploads/2025/11/2026-Prayer-Cycle.pdf
    key: 'pittsburgh',
    name: 'Anglican Diocese of Pittsburgh',
    bishop: 'Bishop Alex',
    source:
      'https://www.adpgh.org/wp-content/uploads/2026/11/2027-Prayer-Cycle.pdf',
    every: 'week',
    entries: {
      '2026-12-20':
        'our Diocesan Governance and Committees: for the Diocesan Council, the Standing Committee, the Committee on Constitution and Canons, and the Commission on Ministry; and for our Mission Partners, Hineni House and Christian Associates of Southwestern Pennsylvania',
      '2026-12-27':
        'our Bishop and Staff: for the Rt. Rev. Alex Cameron and his wife, Tamara; the Rev. Canon Dr. Bill Henry, Sarah Kwolek, Christina Silva, Stephanie Finn, Jen Newhouse, and the Rev. Krystal Hustead, and their families',
      '2027-01-03': 'Abundant Grace Church, West Hills',
      '2027-01-10': 'All Saints Anglican Church, Cranberry Township',
      '2027-01-17': 'All Souls Anglican Church, Wheaton, Illinois',
      '2027-01-24': "Christ's Church Greensburg",
      '2027-01-31': 'Christ Anglican Church, New Brighton',
      '2027-02-07': 'Christ Church Anglican, Brownsville',
      '2027-02-14': 'Christ Church Fox Chapel',
      '2027-02-21': 'Christ Our Hope Anglican Church, Natrona Heights',
      '2027-02-28': 'Christ the Redeemer, Canonsburg',
      '2027-03-07': 'the Church of Our Saviour, Glenshaw',
      '2027-03-14': 'the Church of the Ascension, Oakland',
      '2027-03-21': 'the Church of the Redeemer, Nashville, Tennessee',
      '2027-03-28': 'the Church of the Redeemer, St. Paul, Minnesota',
      '2027-04-04': 'the Church of the Savior, Ambridge',
      '2027-04-11': 'the Church of the Transfiguration, Elizabeth',
      '2027-04-18': 'Epiphany Anglican Fellowship, Ligonier',
      '2027-04-25': 'Grace Anglican Church, Edgeworth',
      '2027-05-02': 'Grace Anglican Church, Grove City',
      '2027-05-09': 'Grace Anglican Church, Mt. Washington',
      '2027-05-16': 'Harvest Anglican Church, Homer City',
      '2027-05-23': 'Holy Innocents Anglican Church, Leechburg',
      '2027-05-30': 'Holy Trinity Anglican Church, Zelienople',
      '2027-06-06': 'Immanuel Anglican Church, Chicago, Illinois',
      '2027-06-13': 'Immanuel Anglican Church Plant, Columbia, Tennessee',
      '2027-06-20': "Jonah's Call, Northside",
      '2027-06-27': 'Mosaic Anglican Church, North Fayette',
      '2027-07-04': 'New Jerusalem Church, Carol Stream, Illinois',
      '2027-07-11': 'Prince of Peace Anglican Church, Hopewell',
      '2027-07-18': 'Reconciliation Anglican Church, Penn Hills',
      '2027-07-25': 'Redeemer Anglican Church, Franklin, Pennsylvania',
      '2027-08-01': 'Redeemer Anglican Church, North Boroughs',
      '2027-08-08': 'Somerset Anglican Fellowship, Somerset',
      '2027-08-15': "St. Alban's Anglican Church, Murrysville",
      '2027-08-22': 'St. Elizabeth Anglican Mission, Bridgeville',
      '2027-08-29': "St. John's Anglican Church, Franklin, Tennessee",
      '2027-09-05': "St. Luke's Anglican Church, Georgetown",
      '2027-09-12': "St. Martin's Anglican Church, Monroeville",
      '2027-09-19': "St. Mary's Anglican Church, Charleroi",
      '2027-09-26': "St. Matthew's Anglican Church, Johnstown",
      '2027-10-03': "St. Peter's Anglican Church, Butler",
      '2027-10-10': "St. Peter's Anglican Church, Uniontown",
      '2027-10-17': "St. Stephen's Church, Sewickley",
      '2027-10-24': 'St. Thomas Anglican Church, Gibsonia',
      '2027-10-31': 'Trinity Anglican Church, Patton',
      '2027-11-07': 'Trinity Church, Washington',
      '2027-11-14': 'our Non-Parochial Clergy',
      '2027-11-21': 'our Licensed Clergy',
      '2027-11-28': 'the Widows and Widowers of Clergy',
      '2027-12-05': "Shepherd's Heart Fellowship",
      '2027-12-12': 'our Mission Partners',
      '2027-12-19': 'our Diocesan Governance and Leaders',
      '2027-12-26': 'our Bishop and Diocesan Staff',
    },
  },
];

function addDays(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

/** The diocese with this key, or null. */
export function findDiocese(key) {
  return DIOCESES.find((diocese) => diocese.key === key) || null;
}

/** The last day a diocese's published cycle covers. */
export function dioceseCycleEnds(diocese) {
  const last = Object.keys(diocese.entries).sort().at(-1);
  const [year, month, day] = last.split('-').map(Number);
  return addDays(
    new Date(year, month - 1, day),
    diocese.every === 'week' ? 6 : 0
  );
}

/** Whether a diocese's published cycle is over on `date`. */
export function dioceseCycleOver(diocese, date = new Date()) {
  return dayKey(date) > dayKey(dioceseCycleEnds(diocese));
}

/**
 * What to pray on `date` in the cycle of the diocese with this key:
 * { title, bidding, prayer }, or null outside its cycle.
 */
export function dioceseCycleFor(key, date) {
  const diocese = findDiocese(key);
  if (!diocese) return null;
  const weekday = date.getDay();
  const weekly = diocese.every === 'week';
  const names =
    diocese.entries[dayKey(weekly ? addDays(date, -weekday) : date)];
  if (!names) return null;
  const when = weekly && weekday !== 0 ? 'this week' : 'today';
  return {
    title: `${diocese.name} Cycle of Prayer`,
    bidding: `In our diocesan Cycle of Prayer ${when}, we pray for ${names}.`,
    // For a Province or Diocese (BCP 2019, Occasional Prayers, 6).
    prayer: `O God, by your grace you have called us in this Diocese to be a good and godly fellowship of faith. Bless our ${diocese.bishop}, and other clergy, and all our people. Grant that your Word may be truly preached and truly heard, your Sacraments faithfully administered and faithfully received. By your Spirit, fashion our lives according to the example of your Son, and grant that we may show the power of your love to all among whom we live; through Jesus Christ our Lord. Amen.`,
  };
}
