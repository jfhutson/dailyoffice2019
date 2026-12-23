/*
  The ACNA Cycle of Prayer
  ========================
  The Anglican Church in North America's published cycle: a diocese, province
  or ministry to pray for each week, listed by its Sunday and kept until the
  Saturday after. MyIntercessions.vue shows it above the reader's own list when
  it is turned on (`acnaCycle` in helpers/intercessions.js).

  From the Anglican Prayer Cycle, August 16, 2026 to August 29, 2027:
  https://anglicanchurch.net/wp-content/uploads/2026/08/2026-2027-ACNA-Cycle-of-Prayer.docx.pdf
  When the next cycle is published, add its Sundays here. After the last week
  listed, nothing is shown in the office and the setting disappears.
*/
import { dayKey } from '@/helpers/intercessions';

// What follows "In the ACNA Cycle of Prayer today, we pray for".
const CYCLE = {
  '2026-08-16':
    'the Province of South Sudan: for The Most Rev. Justin Arama, Archbishop, and his wife, Joyce',
  '2026-08-23':
    'the Province of Alexandria: for the Rt. Rev. Samy Fawzy, Archbishop, and his wife, Madeleine',
  '2026-08-30':
    'the Diocese of Western Anglicans: for the Rt. Rev. Dr. Phil Ashey and his wife, Julie; Bishop Mark Zimmerman and his wife, Cindy',
  '2026-09-06':
    'the Diocese of Cascadia: for Bishop Jake Worley and his wife, Kelly; and Bishop Kevin Allen and his wife, Stefanie',
  '2026-09-13':
    'the Anglican Diocese of the Living Word: for Bishop Julian Dobbs and his wife, Brenda; and Bishop Marc Steele and his wife, Korleen',
  '2026-09-20':
    'the Anglican Province of Rwanda: for The Most Rev. Laurent Mbanda, Archbishop, and his wife, Chantal',
  '2026-09-27':
    'The Most Rev. Hosam Naoum, President Bishop of Jerusalem and the Middle East and Anglican Archbishop in Jerusalem, and his wife, Rafa',
  '2026-10-04':
    'the Church of Confessing Anglicans, the Confessing Anglican Diocese in New Zealand, and The Rt. Rev. Jay Behan, Bishop, and his wife, Jaimee',
  '2026-10-11':
    'the Diocese of Pittsburgh: for Bishop Alex Cameron and his wife, Tamara; and Archbishop Bob Duncan and his wife, Nara',
  '2026-10-18':
    'the Diocese of the Southeast (REC): for Bishop Willie Hill and his wife, Gale; and Bishop William White and his wife, Gail',
  '2026-10-25':
    'the Anglican Province of Nigeria: for The Most Rev. Henry Ndukuba, Metropolitan and Primate of All Nigeria, and his wife, Angela',
  '2026-11-01':
    'the Anglican Province of Myanmar: for The Most Rev. Stephen Than Myint Oo, Archbishop, and his wife, Nan',
  '2026-11-08':
    'the Anglican Province of Uganda: for The Most Rev. Dr. Samuel Stephen Kazimba Mugalu, Archbishop, and his wife, Margaret',
  '2026-11-15':
    'the Diocese of the Mid-Atlantic: for Bishop Chris Warner and his wife Catherine; and Bishop John Guernsey and his wife, Meg',
  '2026-11-22':
    'the Diocese of the Northeast and Mid-Atlantic (REC): for Bishop William Jenkins and his wife, Kim',
  '2026-11-29':
    'the Diocese of Churches for the Sake of Others: for Bishop Jeff Bailey and his wife, Alicia; and Bishop Brian Wallace and his wife, Lisa',
  '2026-12-06':
    'the Diocese of Fort Worth: for Bishop Ryan Reed and his wife, Kathy; and Bishop Keith Ackerman and his wife, Joann',
  '2026-12-13':
    'the Anglican Province of Papua New Guinea: for The Rt. Rev. Nathan Ingen, Acting Archbishop, and his wife, Jesicah',
  '2026-12-20':
    'the Diocese of All Saints: for Bishop Darryl Fitzwater and his wife, Becki; and Bishop Richard Lipka and his wife, Susan',
  '2026-12-27':
    'Global Anglican Future Conference: for its Chairman, Archbishop Laurent Mbanda and his wife, Chantal; for its Vice Chairman, Archbishop Miguel Cavalcanti and his wife, Juliane; and for its General Secretary, Bishop Paul Donison and his wife, Monika',
  '2027-01-03':
    'the Anglican Diocese of the Great Lakes: for Bishop Mark Engel and his wife, Terri; and Bishop Allen Kannapell and his wife, Lisa',
  '2027-01-10': 'the College of Bishops Meeting, January 11–15',
  '2027-01-17':
    'the Provincial Office and Deborah Tepley, Executive Director, and her husband, Luke',
  '2027-01-24':
    'the Provincial Office and the Ven. John Battey, Interim Director of Outreach, and his wife, Jennifer; the Dcn. Dr. Kelley Munger, Director of Safeguarding, and her husband Evan; Dan Hassler, Director of Administration and Operations, and his wife, Desirée; and Sheryl Vittitoe, Director of Finance, and her husband, Keith',
  '2027-01-31':
    'the Anglican Province of the Indian Ocean: for The Most Rev. Gilbert Rateloson Rakotondravelo, Archbishop',
  '2027-02-07':
    'the Special Jurisdiction of the Armed Forces and Chaplaincy: for Bishop Jerome “Jay” Cayangyang, and his wife, Linda; and Bishop David Bena and his wife, Mary Ellen',
  '2027-02-14':
    'the Anglican Province of Southeast Asia: for The Rt. Rev. Dr. Titus Chung, Primate, and his wife, Connie',
  '2027-02-21':
    'the Anglican Province of Congo: for The Most Rev. Dr. Georges Titre Ande, Archbishop',
  '2027-02-28':
    'the Diocese of Christ Our Hope: for Bishop Alan Hawkins and his wife, Angela; Bishop Quigg Lawrence and his wife, Annette; Bishop Steven Breedlove and his wife, Sally; and Bishop Paul Donison and his wife, Monika',
  '2027-03-07':
    'the Gulf Atlantic Diocese: for Bishop Alex Farmer and his wife, Jody; Bishop Neil Lebhar and his wife, Marcia; and Bishop John Miller and his wife, Joyce',
  '2027-03-14':
    'the Anglican Province of South America: for The Most Rev. Brian Williams, Primate',
  '2027-03-21': 'the Diocese of Quincy and Bishop Alberto Morales',
  '2027-03-28':
    'the Anglican Diocese of the South: for Archbishop Foley Beach and his wife, Allison; and Bishop Frank Lyons and his wife, Shawnee',
  '2027-04-04':
    'the Province of Sudan and the Most Rev. Ezekiel Kondo, Archbishop, and his wife Surya',
  '2027-04-11':
    'the Diocese of the Western Gulf Coast and for Interim Bishop Ryan Reed and his wife, Kathy',
  '2027-04-18':
    'the Diocese of San Joaquin and for Bishop Eric Menees and his wife, Florence',
  '2027-04-25':
    'the Anglican Diocese of Canada: for Bishop Daniel Gifford and his wife, Cathryn; Bishop Mike Stewart and his wife, Marianne; Bishop Stephen Leung and his wife, Nona; Bishop Charles Masters and his wife, Judy; and Bishop Trevor Walters and his wife, Dede',
  '2027-05-02':
    'the Diocese of the Central States (REC): for Bishop Jason Grote and his wife, Liz; and Bishop Peter Manto and his wife, Janice',
  '2027-05-09':
    'the Anglican Province of Tanzania and The Most Rev. Dr. Maimbo Mndolwa, Archbishop, and his wife, Frida',
  '2027-05-16':
    'the Anglican Province of Kenya and The Most Rev. Jackson Ole Sapit, Archbishop, and his wife, Esther',
  '2027-05-23':
    'the Diocese of New England: for Bishop Andrew Williams and his wife, Elena; Bishop Bill Love and his wife, Karen; and Bishop Bill Murdoch and his wife, Sally',
  '2027-05-30':
    'the Anglican Network in Europe: for Bishop Andy Lines and his wife, Mandy; Bishop Tim Davies and his wife, Tanya; Bishop Lee McMunn and his wife, Vicky; Bishop Gideon Chukwudalu Ilechukwu and his wife, Chioma; Bishop Ian Ferguson and his wife, Heather; and Bishop Stuart Bell and his wife, Pru',
  '2027-06-06':
    'the Diocese of the Rocky Mountains: for Bishop Kenneth Ross and his wife, Sallie; Bishop Benjamin Fischer and his wife, Brooke; and Bishop Billy Waters and his wife, Janna',
  '2027-06-13':
    'the Diocese of the Upper Midwest and for Bishop Stewart Ruch and his wife, Katherine',
  '2027-06-20':
    'the Diocese of the Carolinas: for Archbishop Steve Wood and his wife, Jacqueline; Bishop David Bryan and his wife, Nancy; Bishop Terrell Glenn and his wife, Teresa; and Bishop Thad Barnum',
  '2027-06-27':
    'GAFCON Australia and The Rev. Peter Smith, Chair, and his wife, Shelley',
  '2027-07-04':
    'the Diocese of the Southwest: for Bishop Steven Tighe and his wife, Patricia; and Bishop Bill Atwood and his wife, Susan',
  '2027-07-11':
    'the Diocese of Mid-America (REC): for Bishop Ray Sutton and his wife, Susan; Bishop Walter Banek and his wife, Nelda; and Bishop Charles Camlin and his wife, Brett',
  '2027-07-18':
    'the Anglican Diocese of South Carolina and Bishop Chip Edgar and his wife, Beth; and Bishop Mark Lawrence and his wife, Allison',
  '2027-07-25':
    'the Anglican Province of West Africa and The Most Rev. Dr. Cyril Kobina Ben-Smith, Primate',
  '2027-08-01':
    'the Anglican Province of Bangladesh and The Most Rev. Samuel Mankhin, Moderator',
  '2027-08-08':
    'GAFCON Ireland and the Rev. Tim Anderson, Chairman, and his wife, Lynn',
  '2027-08-15':
    'the Anglican Church of Chile and the Most Rev. Enrique Lago Zugadi, Primate',
  '2027-08-22':
    'the Anglican Diocese of All Nations: for Bishop Felix Orji and his wife, Lilian; and Bishop Scott Seely and his wife, Miriam',
  '2027-08-29':
    'the Missionary Diocese of Cuba (REC), and Suffragan Bishop John Boonzaaijer and his wife, Christine',
};

// The ACNA's page that offers the current cycle.
export const ACNA_CYCLE_URL = 'https://anglicanchurch.net/resources/';

export const ACNA_CYCLE_PRAYER =
  'Almighty Father, we pray that they may be faithful witnesses for Jesus Christ and empowered by your Holy Spirit to serve you in the world.';

/** The last day the published cycle covers: the Saturday of its last week. */
export function acnaCycleEnds() {
  const [year, month, day] = Object.keys(CYCLE).sort().at(-1).split('-');
  return new Date(Number(year), Number(month) - 1, Number(day) + 6);
}

/** Whether the published cycle is over on `date`, so there is nothing to offer. */
export function acnaCycleOver(date = new Date()) {
  return dayKey(date) > dayKey(acnaCycleEnds());
}

/** The cycle's bidding for the week of `date`, or null outside the cycle. */
export function acnaCycleFor(date) {
  const weekday = date.getDay();
  const sunday = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() - weekday
  );
  const names = CYCLE[dayKey(sunday)];
  if (!names) return null;
  const when = weekday === 0 ? 'today' : 'this week';
  return `In the ACNA Cycle of Prayer ${when}, we pray for ${names}.`;
}
