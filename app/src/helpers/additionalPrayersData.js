/*
  Occasional prayers from other books
  ===================================
  Traditional prayers for occasions the Prayer Book's Occasional Prayers don't
  name, offered with them when the reader turns them on (see
  additionalPrayers.js). `section` is the name of the section of the Occasional
  Prayers that each belongs in.

  The words are the source's own, in its traditional English. Changed from the
  source: capitals follow the Prayer Book ("thee", "thy"), places for a name are
  left out, and the endings that The Priest's Prayer Book shortens ("Through.",
  "Who livest.") are written out as it directs. "Amen." is added when shown. The
  prayers from the Gelasian Sacramentary and the Leofric Missal are translated
  here from the Latin.

  In a prayer for another person, the words to change for that person are in
  <em>, as in the Prayer Book; otherwise the text has no markup.

  Never change a uuid: readers' choices for the offices are stored with it.
*/
export const ADDITIONAL_PRAYERS = [
  {
    uuid: 'a1dcec5e-57cb-51d0-8a4c-cecbb99b6824',
    section: 'The Church',
    title: 'For a Retreat or Quiet Day',
    source: 'A Book of Offices (1917), p. 169',
    paragraphs: [
      'O Lord Jesus Christ, who didst say unto thy disciples, Come ye apart into a desert place and rest a while; Grant, we beseech thee, to thy servants now gathered together, so to seek thee whom our souls desire to love, that we may both find thee and be found of thee. Grant such love and such wisdom to accompany the words which shall be spoken in thy name, that they may not fall to the ground, but may be helpful in leading us onward through the toils of our pilgrimage to that rest which remaineth, where, nevertheless, they rest not day nor night from thy perfect service; who livest and reignest God for ever and ever.',
    ],
  },
  {
    uuid: '43b75ac0-f77c-51d9-8b67-66cbe8521e12',
    section: 'The Church',
    title: 'For Those Between Whom There Is Jealousy',
    source: 'A Book of Offices (1917), p. 168',
    paragraphs: [
      'O Lord Jesus Christ, grant that those who are tempted to estrangement one from another, by consideration and private interest or party feeling, may so devoutly cherish the unity of the Spirit wherewith they are called, that, losing the consciousness of self in the adoration of thy glorious Majesty, they fail not of their portion in the communion of saints when thy kingdom shall be revealed.',
    ],
  },
  {
    uuid: '7e1b2f9e-1119-5ea9-aaeb-b68dfe955d83',
    section: 'Creation',
    title: 'For Fair Weather',
    source: 'The Book of Common Prayer (1662)',
    paragraphs: [
      'O Almighty Lord God, who for the sin of man didst once drown all the world, except eight persons, and afterward of thy great mercy didst promise never to destroy it so again: We humbly beseech thee, that although we for our iniquities have worthily deserved a plague of rain and waters, yet upon our true repentance thou wilt send us such weather, as that we may receive the fruits of the earth in due season; and learn both by thy punishment to amend our lives, and for thy clemency to give thee praise and glory; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '09da541e-a700-5840-bd38-a9674e51a998',
    section: 'Creation',
    title: 'In Danger from Floods',
    source: 'Wilhelm Loehe, Seed-Grains of Prayer, p. 332',
    paragraphs: [
      'O Lord, great God, mighty in counsel and powerful to do, who holdest in thy hand all creatures, heaven and earth, seas and oceans, and canst command them with a sign; have regard unto our great need and the extreme danger into which we have now come. Be with us, that the floods do not drown us nor the deeps swallow us up. Lord Jesus Christ, thou art he whom wind and wave obey. Rebuke the threatening of the waters and the noise of the high waves for us now. Speak but the word, and we are saved, and we will give thanks unto thee for thy grace and the miraculous help which thou shewest unto the children of men, praising thee now and to all eternity.',
    ],
  },
  {
    uuid: 'ae03bad3-1c60-5986-88a2-77813d237a6d',
    section: 'Creation',
    title: 'In a Storm at Sea',
    source: 'The Book of Common Prayer (1662)',
    paragraphs: [
      'O most powerful and glorious Lord God, at whose command the winds blow, and lift up the waves of the sea, and who stillest the rage thereof: We thy creatures, but miserable sinners, do in this our great distress cry unto thee for help: Save, Lord, or else we perish. We confess, when we have been safe, and seen all things quiet about us, we have forgot thee our God, and refused to hearken to the still voice of thy word, and to obey thy commandments: But now we see how terrible thou art in all thy works of wonder; the great God to be feared above all: And therefore we adore thy Divine Majesty, acknowledging thy power, and imploring thy goodness. Help, Lord, and save us for thy mercy’s sake in Jesus Christ thy Son, our Lord.',
    ],
  },
  {
    uuid: '3b712134-933a-5a4b-a5ff-de2e0d6a6fa6',
    section: 'Social Order',
    title: 'For Miners',
    source: 'A Book of Offices (1917), p. 174',
    paragraphs: [
      'Almighty God, to whom darkness and light are both alike; Look upon all thy sons who labour under the earth; keep them mindful of thy presence and protect them in their labour; let no evil come near them; save them from all accident and suffering; and grant that they may serve thee so faithfully in this life, and in the darkness of their labour, that they may at last attain to the brightness of thy glory; through him who gave himself to labour and suffer for them, thy Son Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'e3dee4f0-4cf0-5aa0-8031-2abc48bfcbee',
    section: 'Social Order',
    title: 'For Those Who Must Work on the Lord’s Day',
    source: 'A Book of Offices (1917), p. 175',
    paragraphs: [
      'O Lord, have mercy upon all those who are required to continue in their work upon thy holy day. Draw their thoughts to thyself, and make them partakers of the benefits of the prayers and intercessions of thy holy Church. And grant to their employers grace to consider the needs of those whom thou hast made in thine image; that they who toil may fail not finally to attain to that rest which remaineth for the people of God; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '026a9c3a-e8c6-57d9-91c0-85e1373e8d62',
    section: 'Social Order',
    title: 'For Those Who Fish for Their Living',
    source: 'The Priest’s Prayer Book (1906), p. 46',
    paragraphs: [
      'O Lord Jesu Christ, who chosest fishers for thine Apostles, and didst twice grant them a miraculous draught, bless, we beseech thee, these nets for the service of mankind, and vouchsafe that those who use them may labour diligently and prosperously in their calling in this world, and that when the net of the kingdom of heaven is drawn to the shore they may in no wise be cast away, but may be gathered into thy vessels; through thy mercy, O our God, who art blessed and livest for evermore.',
    ],
  },
  {
    uuid: 'ab1f2f51-bdd1-57e6-b284-522eb3583165',
    section: 'Social Order',
    title: 'For Landlords',
    source: 'The Primer (1553), p. 458',
    paragraphs: [
      'The earth is thine, O Lord, and all that is contained therein; notwithstanding thou hast given the possession thereof unto the children of men, to pass over the time of their short pilgrimage in this vale of misery: We heartily pray thee, to send thy Holy Spirit into the hearts of them that possess the grounds, pastures, and dwelling places of the earth, that they, remembering themselves to be thy tenants, may not rack and stretch out the rents of their houses and lands, nor yet take unreasonable fines and incomes after the manner of covetous worldlings, but so let them out to other, that the inhabitants thereof may both be able to pay the rents, and also honestly to live, to nourish their families, and to relieve the poor: give them grace also to consider, that they are but strangers and pilgrims in this world, having here no dwelling place, but seeking one to come; that they, remembering the short continuance of their life, may be content with that that is sufficient, and not join house to house, nor couple land to land, to the impoverishment of other, but so behave themselves in letting out their tenements, lands, and pastures, that after this life they may be received into everlasting dwelling places: through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'dfbe8cb9-10f0-5311-9575-e812bc835685',
    section: 'Social Order',
    title: 'For Lawyers',
    source: 'The Primer (1553), p. 459',
    paragraphs: [
      'We know, O Lord, that the law is good, if a man use it lawfully, given of thee as a singular gift unto the children of men for maintenance of godly orders, for putting away of iniquity and wrongs, for restoring of men unto their right, for the advancement of virtue, and punishment of vice: we most heartily pray thee, which art the lawgiver, which alone is able to save and to destroy, from whom also cometh all wisdom, and prudence, and knowledge, so to rule through the governance of thy Holy Spirit the hearts of lawyers, that they with discretion and indifferency hearing men’s causes being in controversy, and weighing them justly and truly according to the truth and equity of the law, may without partiality both faithfully give counsel, and also indifferently pronounce of all such causes as be brought unto them, and by no means suffer themselves to be corrupted with bribes and gifts, which blind the eyes of the wise and subvert true judgment: but grant them to walk so uprightly in all men’s matters, that they seeking with godly travails a quietness among men in this world, may after their departure from this troublous vale of misery enjoy everlasting rest and quietness in thy heavenly mansion, through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'fa4c0437-e07a-5337-a821-dd6d03245645',
    section: 'Social Order',
    title: 'For Foreign Students',
    source: 'A Book of Offices and Prayers (1927), p. 158',
    paragraphs: [
      'O God the Father of all mankind, we would remember before thee the men and women who come from many lands to study in our universities. Guide and protect them in the difficulties and temptations which beset them in their new surroundings. Keep alive in their hearts the love of all that is good in their home life, and give them also insight to appreciate and share that which is good in ours. Pardon the faults of temper and manners by which we so often offend them; and grant unto us true humility, love and patience that we may welcome them in the spirit of the Master whom we desire to serve.',
    ],
  },
  {
    uuid: 'f81ebf96-38df-5773-a35d-86815bf563b3',
    section: 'Those in Need',
    title: 'For a Woman with Child',
    source: 'A Book of Offices and Prayers (1927), p. 136',
    paragraphs: [
      'Almighty God, the Father of all mercy and comfort, graciously behold this thine handmaid; that by thy continual aid she, with her child, may be preserved from all perils and the fear of them. Bestow upon her, O good Lord, patience in her time of waiting and assist her with thy most merciful aid and protection in all her necessity, and grant that at the fulness of her time she may safely be delivered, to her joy and comfort, and to the glory of thy holy Name; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'b87ff9af-7da6-57d8-8855-36432ea19c1c',
    section: 'Those in Need',
    title: 'After a Miscarriage',
    source: 'The Priest’s Prayer Book (1906), p. 66',
    paragraphs: [
      'O Lord Jesu Christ, who wast conceived by the Holy Ghost, born of the Virgin Mary, and laid when an infant in the manger; have mercy upon this thy servant, whom thou hast been pleased to afflict with the loss of her offspring; grant her comfort in her sorrow, remission of her sins, and restoration to bodily health, and vouchsafe that her light affliction may work for her an exceeding and eternal weight of glory, through thy loving-kindness; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
  },
  {
    uuid: '93f26027-4209-5420-bd55-71e1e2ff06b8',
    section: 'Those in Need',
    title: 'After an Accident',
    source: 'The Priest’s Prayer Book (1906), p. 70',
    paragraphs: [
      'O Lord Jesu Christ, who didst stretch out thine hand to save thine Apostle, Saint Peter, when sinking in the water; mercifully grant thy help unto this thy servant whom thou hast suffered to fall into affliction, and vouchsafe that <em>he</em>, calling upon thee in faith, may be restored by thy loving-kindness; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
  },
  {
    uuid: '1f48e1e5-5f79-5141-9cae-8641ea9d7ed9',
    section: 'Those in Need',
    title: 'After an Attempted Suicide',
    source: 'The Priest’s Prayer Book (1906), p. 78',
    paragraphs: [
      'O Almighty God, who givest us our life in this world that we may prepare for the life to come; have pity, we beseech thee, upon this thy servant, who would rashly have thrown away thy gift, and as thou hast in mercy defeated <em>his</em> designs, so do thou grant unto <em>him</em> time and grace for repentance; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '2ae9dd4d-5295-5156-afae-b08ab8fcb7e9',
    section: 'Those in Need',
    title: 'For the Blind',
    source: 'The Priest’s Prayer Book (1906), p. 65',
    paragraphs: [
      'O Lord Jesu Christ, who didst open the eyes of the blind who prayed unto thee; mercifully grant that we, trusting in thy love, may so pass through the darkness of this present world, as at length to behold thy face in glory; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
  },
  {
    uuid: '482b42a1-896d-55f5-9056-737f3e1b3d6e',
    section: 'Those in Need',
    title: 'For the Deaf',
    source: 'The Priest’s Prayer Book (1906), p. 137',
    paragraphs: [
      'O Lord Jesu Christ, who at the intercession of thy disciples didst heal one that was deaf, and had an impediment in his speech; graciously hearken unto our prayers in behalf of this thy servant, and so open <em>his</em> ears unto discipline that <em>he</em> may in all things be ready to fulfil thy holy commandments; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
  },
  {
    uuid: '4cf0941b-92f7-581f-962c-5efa9bb16b8c',
    section: 'Those in Need',
    title: 'For Widows and Orphans',
    source: 'A Book of Offices (1917), p. 176',
    paragraphs: [
      'O heavenly Father, we beseech thee to defend and protect the fatherless children and widows, and grant that the loss of their natural guardians may lead them to rely the more entirely on thy supernatural care, who wilt not leave comfortless such as faithfully seek thee; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '06cc566d-89ec-5aef-9657-39ca3af29fa6',
    section: 'Those in Need',
    title: 'For Those Who Have None to Pray for Them',
    source: 'A Book of Offices (1917), p. 176',
    paragraphs: [
      'O Lord Jesus Christ, who ever livest to make intercession for us, let thy mercy be extended to all those who have none upon earth to pray for them in thy Name, and bring them, for thine own sake, to a participation of thy grace on earth, that they may praise thee with all thy saints in thine everlasting glory.',
    ],
  },
  {
    uuid: '84cb92b9-daa4-5653-9288-8db85930dd8a',
    section: 'Those in Need',
    title: 'For Those in Perplexity',
    source: 'A Book of Offices and Prayers (1927), p. 138',
    paragraphs: [
      'O Almighty God, who knowest our several necessities; Do thou of thy great mercy direct aright those thy children who are harassed by the manifold perplexities belonging to this world of darkness. Guide them with thy heavenly light, and provide for them such counsel as may best enable them to draw near to thee, that they may return if they have erred, and may go forward in the right way if they are hesitating, and may be received into thy glory when their perseverance hath been manifested; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '769ae4f3-0efe-5d1a-b9b2-201fba32fcb7',
    section: 'Those in Need',
    title: 'For Neglected Children',
    source: 'A Book of Offices and Prayers (1927), p. 94',
    paragraphs: [
      'Regard, O Lord God, with thy mercy, all destitute and neglected children, who live in homes of vice where thy Word is never read, and the voice of prayer is never heard. Raise up friends, we pray thee, who will seek them out, and bring them within the blessed influences and holy instruction of thy Church, that they may know thee, and walk in the way of eternal life; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '4570df35-d26e-5ced-9df9-f3590a32828e',
    section: 'Those in Need',
    title: 'For Those Leaving Their Native Country',
    source: 'The Priest’s Prayer Book (1906), p. 20',
    paragraphs: [
      'O God, who didst send thy servant Joseph into Egypt to prepare food for his father and his brethren against the day of famine and necessity, and bringing them into the land of Goshen didst nourish them there; mercifully guard and guide these thy servants who are leaving this their native country to seek employment and sustenance in a foreign land. Prosper their undertaking, and keep them in all thy ways, and so nourish them, of thy goodness, in things spiritual and temporal, that they, knowing themselves to be strangers and pilgrims upon earth, may at length attain unto the pleasant land wherein is the heavenly Jerusalem, and there be filled with thy bounty; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '223995c8-2955-5400-800a-2c5d564bf143',
    section: 'Those in Need',
    title: 'For Those at Sea',
    source: 'The Priest’s Prayer Book (1906), p. 218',
    paragraphs: [
      'O Lord God Almighty, who walkest upon the wings of the wind, and bindest the floods from overflowing; mercifully protect thy servants from perils in the sea, as thou didst save Noah in the ark, Peter when he was sinking, and Paul in time of shipwreck, that they may always praise thy holy Name, and when they leave their ships may follow thy Son for evermore; through the same Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'd4ef24c6-d7f5-5848-8c0e-7cc5220c85e4',
    section: 'Family and Personal Life',
    title: 'For Fathers and Mothers',
    source: 'The Primer (1553), p. 462',
    paragraphs: [
      'The fruit of the womb and the multitude of children is thy gift and blessing, O Lord God, given to this end, that they may live to thy glory, and the commodity of their neighbour. Forasmuch therefore, as thou of thy goodness hast given me children, I beseech thee give me also grace to train them up even from their cradles in thy nurture and doctrine, in thy holy laws and blessed ordinances, that from their very young age they may know thee, believe in thee, fear, love, and obey thee, and diligently walk in thy commandments all the days of their life, unto the praise of thy glorious name: through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '60f874e7-9320-5a55-8d3e-91f8889e5893',
    section: 'Family and Personal Life',
    title: 'A Woman’s Prayer When with Child',
    source: 'Christian Prayers and Meditations (1578), p. 544',
    paragraphs: [
      'Thy wisdom and power shine forth in all thy works, O Lord; but yet much more great, more manifest, and more wonderful are they, in the shaping of man. Of how small beginning dost thou make so marvellous a living thing, shedding a soul into it, whose original is from heaven, to the intent he should long to return thither, as into his country.',
      'And now, that thou hast vouchsafed to make me, as it were, thy workhouse, wherein to fashion so singular a work, I most humbly and heartily thank thee, beseeching thee, that, as thou hast given me ability to conceive, so thou wilt give me strength to the perfecting of the thing that is in breeding, that I may safely both bear it and bring it forth. Truly thou, O merciful Father, hadst of thine own goodness made this work of child-bearing easy; but our sin hath made it sorrowful, and full of danger.',
      'O most gracious workman, let thy pitifulness amend the thing, which our sinfulness hath marred, and either abate my pain, that I may not have need of so great strength, tendance, and cunning; or else, increase my strength, power, and courage, that I may be able to overcome all the pain of my travail.',
    ],
  },
  {
    uuid: '814ab8bd-41d5-580c-a5cf-fc851b658ac0',
    section: 'Family and Personal Life',
    title: 'At the Adoption of a Child',
    source: 'The Priest’s Prayer Book (1906), p. 213',
    paragraphs: [
      'O Lord our God, who through thy beloved Son, our Lord Jesus Christ, hast called us to be the children of God by adoption and the grace of thine Almighty and Holy Spirit, who hast said, I will be to him a Father, and he shall be to me a son; look down, O merciful King, from thy holy dwelling-place on these thy servants, and unite them as parents and child by thy Holy Spirit. Stablish them in thy love, bind them together with thy good favour, bless them in thy glory, confirm them in thy faith, that they may ever keep, and not make void, the promises of their lips, and thyself receive their pledge, which they have vowed before thee, that they may preserve it unbroken and truly unto their lives’ end, living unto thee, our living and very God, and may be heirs of thy heavenly kingdom; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '081c551d-ffbc-5491-b9f8-89c4e90f6009',
    section: 'Family and Personal Life',
    title: 'Before Building a House',
    source:
      'Book of Needs of the Holy Orthodox Church, tr. G. V. Shann (1894), ch. XXVIII',
    paragraphs: [
      'O God Almighty, who didst make the heaven in understanding, and didst found the earth on its firmness, thou builder and creator of all; look upon thy servant, who purposeth, in the might of thy strength, to erect a house for habitation, and to set it up with a building. Do thou stablish the same on a firm rock, and, according to thy divine evangelical voice, so found it that neither wind nor water, nor anything whatsoever may be able to injure it. Be pleased to bring it to completion, and deliver them that desire to live therein from every snare of the enemy.',
      'For thine is the might, and thine is the kingdom, and the power, and the glory, of the Father, and of the Son, and of the Holy Ghost, now and ever, and to ages of ages.',
    ],
  },
  {
    uuid: '741225fd-404a-5fd8-9115-e58d9c0a5e2f',
    section: 'Family and Personal Life',
    title: 'On Entering a New Home',
    source:
      'Charles Lewis Slattery, Prayers for Private and Family Use (1922), p. 35',
    paragraphs: [
      'O Lord Jesus, who didst enter the home of thy friends in Bethany, sharing its sorrow and its joy; Enter, we pray thee, this house as its perpetual guest. Grant that mirth and gladness may be an offering to thee, even as prayer and praise. Grant to all who rest beneath this roof refreshment and strength whereby they may go forth to bolder service in thy Name. And should days of darkness befall, turn them, O Christ, to days of light, opening our eyes to see thy bright presence even in the blackness of this world’s night. And so, O Lord, lead us day by day to closer fellowship with thee, who art, with the Father and the Holy Spirit, the God of Love and Peace and Joy, world without end.',
    ],
  },
  {
    uuid: '3f3e3bf8-ffc4-53b5-b0d3-b97d2028d5ec',
    section: 'Family and Personal Life',
    title: 'On Leaving a Home',
    source: 'Samuel Johnson, Prayers and Meditations, p. 147',
    paragraphs: [
      'Almighty God, Father of all mercy, help me by thy grace, that I may with humble and sincere thankfulness remember the comforts and conveniences which I have enjoyed at this place, and that I may resign them with holy submission, equally trusting in thy protection when thou givest and when thou takest away. Have mercy upon me, O Lord, have mercy upon me.',
      'To thy fatherly protection, O Lord, I commend this family. Bless, guide, and defend them, that they may so pass through this world, as finally to enjoy in thy presence everlasting happiness, for Jesus Christ’s sake.',
    ],
  },
  {
    uuid: '669daebd-2395-5d67-87fc-3d7c34d04965',
    section: 'Family and Personal Life',
    title: 'Before Any New Study',
    source: 'Samuel Johnson, Prayers and Meditations, p. 11',
    paragraphs: [
      'Almighty God, in whose hands are all the powers of man; who givest understanding, and takest it away; who, as it seemeth good unto thee, enlightenest the thoughts of the simple, and darkenest the meditations of the wise, be present with me in my studies and inquiries.',
      'Grant, O Lord, that I may not lavish away the life which thou hast given me on useless trifles, nor waste it in vain searches after things which thou hast hidden from me.',
      'Enable me by thy Holy Spirit, so to shun sloth and negligence, that every day may discharge part of the task which thou hast allotted me; and so further with thy help that labour which, without thy help, must be ineffectual, that I may obtain, in all my undertakings, such success as will most promote thy glory, and the salvation of my own soul, for the sake of Jesus Christ.',
    ],
  },
  {
    uuid: '3f48bfbd-a152-5e51-af6d-d7b966af2522',
    section: 'Family and Personal Life',
    title: 'Before Making a Will',
    source: 'The Priest’s Prayer Book (1906), p. 91',
    paragraphs: [
      'O Lord, whose loving-kindness is everlasting, and whose justice is infinite; mercifully grant thy Holy Spirit unto thy servant, that <em>he</em> may be a faithful steward of that which thou hast committed unto <em>his</em> charge, so as not to wrong any to whom <em>he</em> is bound by kindred or duty, and that showing compassion unto thy poor, <em>he</em> may obtain thy mercy; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '7a8dcb2d-313e-57d7-abdc-19575fb9e0be',
    section: 'Family and Personal Life (Throughout the Day)',
    title: 'On Going Out',
    source: 'Christian Prayers and Meditations (1578), p. 443',
    paragraphs: [
      'I must be fain to go abroad among the snares, which the devil, and his handservant the world, have laid for me: and I carry with me, besides, the stings of mine own flesh. Guide me, therefore, O thou most sure guide: be thou my leader, thou God of my welfare. Defend me, O Captain, from the trains and stales that are laid for me: that whatsoever things I shall meet with, I may make no more account of them than they are worthy of, but keep on my way, with mine eyes so fast fixed and settled upon thee alone, as I may not deal with anything further forth than it hath respect unto thee. Lord, shew me thy ways, and lead me in thy paths, for thy Son’s sake.',
    ],
  },
  {
    uuid: '2ad81eaf-ae5d-5d41-9801-6795bfab388e',
    section: 'Family and Personal Life (Throughout the Day)',
    title: 'At the Lighting of Candles',
    source: 'Christian Prayers and Meditations (1578), p. 445',
    paragraphs: [
      'Great and thick darkness overwhelmeth our hearts, O Lord, until thy light do chase it away. Thy day-sun, O most wise Workmaster, is as the cresset of this bodily world: and unto the spiritual world the cresset is thy wisdom, from whence springeth the light, both of our bodies and of our souls. At the coming of the night upon the day thou hast given us candles for a remedy of the darkness: and for a remedy of our ignorance after sin, thou hast given us thy doctrine, which thy Son (who loveth us most dearly) hath brought down unto us.',
      'Wherefore, thou fountain and teacher of all truth, make us through both those lights to see such things, as may drive away the dimness of our minds. The light of thy countenance is sealed upon us, O Lord: thou hast put lightsomeness into our hearts. Thy word is a lantern to my feet, and a light to my paths.',
    ],
  },
  {
    uuid: '77b30246-c8db-5092-b467-103cec8bbe09',
    section: 'Family and Personal Life (Throughout the Day)',
    title: 'When Sleepless',
    source: 'The Priest’s Prayer Book (1906), p. 138',
    paragraphs: [
      'O Lord God Almighty, whom Angels praise without ceasing day or night, and who hast framed the stars, that faint not in their watches; grant unto thy servant that, in the watches of the night <em>his</em> soul may be so stayed on thee, that <em>he</em> may continually praise and bless thy holy Name; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '7f411a98-d0e3-577c-ab56-dd126238d070',
    section: 'Personal Devotion',
    title: 'Against Worldly Care',
    source: 'The Primer (1559), p. 104',
    paragraphs: [
      'O most dear and tender Father, our defender and nourisher, endue us with thy grace, that we may cast off the great blindness of our minds, and carefulness of worldly things, and may put our whole study and care in keeping of thy holy law; and that we may labour and travail for our necessities in this life, like the birds of the air and the lilies of the field, without care. For thou hast promised to be careful for us, and hast commanded, that upon thee we should cast all our care, which livest and reignest world without end.',
    ],
  },
  {
    uuid: '9deaa51c-f866-5595-9cd3-55b7871e73a1',
    section: 'Personal Devotion',
    title: 'Against Envy',
    source: 'The Primer (1559), p. 105',
    paragraphs: [
      'Lord, the inventor and maker of all things, and the disposer of thy gifts, which thou bestowest of thy bounteous liberality, giving to each man more than he deserveth, unto each man sufficiently, so that we have no cause of grudge or envy, sith thou givest unto all men of thine own, and unto such as deserve it not, and to each man sufficiently toward the heavenly blessedness: grant us, that we be not envious, but quietly content with thy judgment, and the disposing of thy gifts and benefits. Grant us to be thankful for that we receive, and not to murmur secretly with our selves against thy judgment and blessed will in bestowing thy free benefits; but rather, that we love and praise thy bounteous liberality, as well in others, as in our self, and always magnify thee, O Lord, the well of all gifts and goodness. To thee be glory for ever.',
    ],
  },
  {
    uuid: '4ff1d449-8f35-532b-af2f-69591a971df4',
    section: 'Personal Devotion',
    title: 'Against Anger',
    source: 'The Primer (1559), p. 105',
    paragraphs: [
      'Lord Jesu Christ, which saidst, whosoever is angry with his brother, shall be guilty to judgment; which also dost reserve from time to time all vengeance and displeasure to thy secret and just judgment: Grant us, of thy great mercy, that by no manner occasion we fall not into disordering of ourself by anger and desire of revenging, but that we may alway remember, not only thy godly commandment, which chargeth us to do well to them that hate us, and to pray for them that say evil by us; but also, that we bear in mind thy holy example, which didst pray for them that cruelly crucified thee. To thee, with the Father and the Holy Ghost, be glory everlasting.',
    ],
  },
  {
    uuid: 'dc6579ce-0f1f-5e71-889f-400f8a8546a9',
    section: 'Personal Devotion',
    title: 'For a Quiet Conscience',
    source: 'The Primer (1553), p. 469',
    paragraphs: [
      'The wicked is like a raging sea which is never in quiet, neither is there any peace to the ungodly; but such as love thy law, O Lord, they have plenty of peace, they have quiet minds and contented consciences, which is the greatest treasure under the sun, given of thee to so many as seek it at thy hand with true faith and continual prayer. Give me, O Lord, that joyful jewel, even a quiet mind and a contented conscience, that I being free from the damnable accusations of Satan, from the crafty persuasions of the world, from the subtle enticements of the flesh, from the heavy curse of the law, and fully persuaded of thy merciful goodness toward me through faith in thy Son Christ Jesu, may quietly serve thee both bodily and ghostly, in holiness and righteousness all the days of my life.',
    ],
  },
  {
    uuid: 'fad371fb-ef94-5def-a1b7-517711657a48',
    section: 'Personal Devotion',
    title: 'After Time Ill Spent',
    source: 'Samuel Johnson, Prayers and Meditations, p. 12',
    paragraphs: [
      'O Lord, in whose hands are life and death, by whose power I am sustained, and by whose mercy I am spared, look down upon me with pity. Forgive me, that I have this day neglected the duty which thou hast assigned to it, and suffered the hours, of which I must give account, to pass away without any endeavour to accomplish thy will, or to promote my own salvation. Make me to remember, O God, that every day is thy gift, and ought to be used according to thy command. Grant me, therefore, so to repent of my negligence, that I may obtain mercy from thee, and pass the time which thou shalt yet allow me, in diligent performance of thy commands, through Jesus Christ.',
    ],
  },
  {
    uuid: '6a5d6a4a-4180-56c2-921d-0fec8feac4c2',
    section: 'Thanksgivings',
    title: 'For Fair Weather',
    source: 'The Book of Common Prayer (1662)',
    paragraphs: [
      'O Lord God, who hast justly humbled us by thy late plague of immoderate rain and waters, and in thy mercy hast relieved and comforted our souls by this seasonable and blessed change of weather: We praise and glorify thy holy Name for this thy mercy, and will always declare thy loving-kindness from generation to generation; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '69b05caf-0467-54c3-acf1-c484731127ee',
    section: 'Thanksgivings',
    title: 'After a Storm at Sea',
    source: 'The Book of Common Prayer (1662)',
    paragraphs: [
      'O most blessed and glorious Lord God, who art of infinite goodness and mercy: We thy poor creatures, whom thou hast made and preserved, holding our souls in life, and now rescuing us out of the jaws of death, humbly present ourselves again before thy Divine Majesty, to offer a sacrifice of praise and thanksgiving, for that thou heardest us when we called in our trouble, and didst not cast out our prayer, which we made before thee in our great distress: Even when we gave all for lost, our ship, our goods, our lives, then didst thou mercifully look upon us, and wonderfully command a deliverance; for which we, now being in safety, do give all praise and glory to thy holy Name; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '412f83ce-f854-5b61-8fc1-84d92babb657',
    section: 'Thanksgivings',
    title: 'For a Sudden Great Joy',
    source:
      'Charles Lewis Slattery, Prayers for Private and Family Use (1922), p. 84',
    paragraphs: [
      'O heavenly Father, the memorial of whose abundant kindness is from generation to generation; I bless thy Name for the joy with which on this day thou hast crowned my life. Grant me to live henceforth as becometh one to whom thou hast given honour and gladness; that, through loving and unselfish service to men, I may declare thy power, thy glory, and the mightiness of thy kingdom; through him who, when he was ready to mount the throne of his cross for the joy that was set before him, knelt most lovingly to wash the feet of his disciples, Jesus Christ, the radiant Master of the world, both now and evermore.',
    ],
  },
  {
    uuid: '74faddcd-10dc-5db0-9e04-aaa358d77d99',
    section: 'Those in Need',
    title: 'For a Woman Longing for a Child',
    source: 'The Gelasian Sacramentary (8th century), newly translated, p. 270',
    paragraphs: [
      'Almighty and everlasting God, who didst turn into joy the continual sighing of Hannah as she prayed unto thee, and didst make her fruitful: Mercifully fulfil the desire of thy handmaid, that she may conceive; and, to the praise of thy glory, graciously take away from her the reproach of barrenness; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '5be7dd94-6b5a-567c-9675-6d0fd9873441',
    section: 'Those in Need',
    title: 'For the Gift of a Child',
    source: 'The Gelasian Sacramentary (8th century), newly translated, p. 269',
    paragraphs: [
      'O God, who didst graciously hear thy servant Isaac when he entreated thee for his wife because she was barren, and didst grant that Rebekah should conceive: Mercifully hear the prayers of thy handmaid for the gift of a child; that the hope which she hath firmly set upon thy mercy may be confirmed by receiving that which she asketh; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'c400d588-a25a-5820-8f02-0b0b39379cf9',
    section: 'Those in Need',
    title: 'For a Child Beyond Hope',
    source: 'The Gelasian Sacramentary (8th century), newly translated, p. 269',
    paragraphs: [
      'O God, who by Abraham didst vouchsafe to make fruitful the womb of Sarah, that was as dead, so that even against hope a child was born to her: Graciously look upon the prayers of thy handmaid, who beseecheth thee because of her barrenness; and, after the manner of the fathers of old, grant unto her fruitfulness, and bless the child whom thou shalt give; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '7b08ca0e-d496-5fc6-aa89-18acb251293d',
    section: 'Those in Need',
    title: 'When Hope of a Child Is Failing',
    source: 'The Leofric Missal of Exeter, newly translated, p. 229',
    paragraphs: [
      'O God, who lookest with pity upon the distress of the barren, and dost wonderfully make them fruitful even when they have despaired: Mercifully grant that thy handmaid may obtain of thee the child whom of herself she hath no power to conceive; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '93b10be8-e1fc-5986-94b6-261dec1960ab',
    section: 'Those in Need',
    title: 'For a Woman in Childbirth',
    source: 'The Priest’s Prayer Book (1906), p. 139',
    paragraphs: [
      'O Lord, who lookest always lovingly upon thy creatures; bow down thine ears to our prayers, and mercifully look upon thy servant suffering under great weakness of body; visit her with thy salvation, grant unto her the medicine of thy heavenly grace, and by thine almighty power preserve her offspring both in body and soul; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '9984016e-9ea5-59a1-8b55-d8b37c4ebfd3',
    section: 'Those in Need',
    title: 'For a Sick Child',
    source: 'A Book of Offices and Prayers (1927), p. 177',
    paragraphs: [
      'O heavenly Father, watch with us, we pray thee, over the sick child for whom our prayers are offered, and grant that <em>he</em> may be restored to that perfect health which it is thine alone to give; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'afad3b95-aa5b-5a8f-b427-b5ed20b1fad7',
    section: 'Those in Need',
    title: 'For Parents Whose Child Is Sick',
    source: 'A Book of Offices and Prayers (1927), p. 178',
    paragraphs: [
      'O God most merciful and gracious, who hast taught us in thy holy word to cast all our care upon thee; Relieve, we pray thee, the anxiety of thy servants; and, that they may trust themselves and their dear child wholly unto thee, teach them ever more and more to know the greatness of thy love and sympathy, which thou hast revealed to us in thy Son, our Saviour Jesus Christ.',
    ],
  },
  {
    uuid: '84be62cb-7073-5178-84e2-3ef8ec271f48',
    section: 'Those in Need',
    title: 'For One in Severe Pain',
    source: 'A Book of Offices and Prayers (1927), p. 178',
    paragraphs: [
      'By thine overflowing mercy, heal, O merciful Lord, the pains, the weakness, and the increasing sickness of thy servant, whose strength faileth <em>him</em> through the sharpness of <em>his</em> sufferings; that being delivered <em>he</em> may gratefully give thanks unto thee; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '8fd7ef37-c5ef-5484-96aa-580d3c9524d6',
    section: 'Those in Need',
    title: 'For One Who Is Unconscious',
    source: 'The Priest’s Prayer Book (1906), p. 138',
    paragraphs: [
      'O most merciful Lord Jesu Christ our Saviour, who, to do away our offences, didst not only bear cruel stripes, and shameful insults, and mocking, and a painful crown of thorns, but wast willing also to be fastened naked to the Cross like a thief; we pray thee, by these thy sufferings, that thou wouldest hear us in behalf of this thy servant, who, through weakness of mind and body, cannot now plead for <em>himself</em>. We pray thee, by the merits of thy bitter Passion and Death, that thou wouldest mercifully regard <em>his</em> infirmity, pardon all <em>his</em> sins, and bring <em>him</em> to everlasting joy; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
  },
  {
    uuid: '07dc0155-7b42-55e3-b05e-5eb4f4f90779',
    section: 'Those in Need',
    title: 'For One Subject to Seizures',
    source: 'The Priest’s Prayer Book (1906), p. 139',
    paragraphs: [
      'O merciful Lord, look, we pray thee, with pity upon this thy servant, whose power oftentimes leaveth <em>him</em>, and whose understanding departeth from <em>him</em>; give thy holy Angels charge over <em>him</em> to preserve <em>him</em> from harm, and if it shall please thee to withdraw this grievous affliction from <em>him</em>, grant that, relieved by thy mercy, <em>he</em> may be ever mindful of thy love; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
  },
  {
    uuid: '2f61593d-840b-5eef-8481-885e7c93091e',
    section: 'Those in Need',
    title: 'For Those in Hospital',
    source: 'The Priest’s Prayer Book (1906), p. 137',
    paragraphs: [
      'Almighty and merciful God, we beseech thee of thy great goodness to visit these thy servants who lie weary in this house, that as thou didst visit Tobit and Sara, Peter’s wife’s mother, and the Centurion’s servant, so these also, restored to their former health of mind and body, may give thanks unto thee in thy Church; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '1b3a64bb-8741-59ef-8f90-3a681f7d97d1',
    section: 'Those in Need',
    title: 'When Beginning to Recover',
    source: 'The Priest’s Prayer Book (1906), p. 142',
    paragraphs: [
      'O most mighty and merciful God, fulfil, we beseech thee, the work of healing which thou hast so graciously begun, and grant that thy servant may be restored whole to thy Church to show forth thy praise, and taking thy easy yoke and light burden upon <em>him</em>, may henceforth serve thee in reverence and godly fear all the days of <em>his</em> life; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'b6ec3781-23de-5c11-b34f-8bc4a6c893e1',
    section: 'Those in Need',
    title: 'For One Kept from Church',
    source: 'A Book of Offices and Prayers (1927), p. 183',
    paragraphs: [
      'O heavenly Father, we pray for a blessing upon thy servant, hindered by infirmity from going up to the house of prayer. Thine eyes are in every place. Thine ear is open unto every prayer that is offered in spirit and in truth. O be with thy servant in <em>his</em> home, and may <em>he</em> find thy presence ever near to <em>him</em>. Thou hast cut off from <em>him</em> the privilege of worshipping with <em>his</em> brethren in the congregation. Give <em>him</em> much joy and comfort in the prayer of the secret closet. And so bless and guide <em>him</em>, O merciful Father, that, when the poor, imperfect worship of this world is no more, <em>he</em> may join for ever in the glorious and perfect worship of the heavenly chorus; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'ff1849b6-7851-5ef0-828f-ec4dd5477146',
    section: 'Those in Need',
    title: 'For One Confined at Home',
    source: 'A Book of Offices and Prayers (1927), p. 183',
    paragraphs: [
      'O Lord God, who makest all things work together for good, thou hast been pleased to withdraw thy servant from many occupations and pleasures which others enjoy; Grant that <em>he</em> may the more find <em>his</em> happiness in peaceful rest and communion with thee, and fill <em>his</em> heart with sweet thoughts of the good things God hath prepared for them that love him, that others seeing <em>his</em> content and cheerfulness, may take note of <em>him</em> that <em>he</em> hath been with Jesus; and thus by <em>his</em> weakness, the Son of God shall be glorified. Be very near to <em>him</em>, O Lord, through this life and bring <em>him</em> at last to that land where there shall be no more pain; for the sake of Jesus Christ, <em>his</em> Saviour.',
    ],
  },
  {
    uuid: '3e526851-015b-5786-adac-627181b24883',
    section: 'Those in Need',
    title: 'In Time of Calamity',
    source: 'A Book of Offices (1917), p. 183',
    paragraphs: [
      'Have mercy, O Lord, on all those who have suffered in our recent affliction; supply their outward need, and grant that the present distress may awaken many to energy and love, so that we all, glorifying thy holy name, may experience in our sorrows the blessedness of his help who bore our griefs; and when this life of sorrow shall be ended, may commit our souls, along with all those whom we have loved, to thy most holy keeping; through the same thy Son, Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'a95b26e2-a469-55f1-a295-3e5d513e4217',
    section: 'The Church',
    title: 'Before a Baptism',
    source: 'The Priest’s Prayer Book (1906), p. 36',
    paragraphs: [
      'O God, who art pleased to admit every age and sex to serve thy Divine Majesty; we beseech thee for <em>him</em> who is to be dedicated to thee in Holy Baptism, grant that the sign of the holy Cross of thine only-begotten Son may protect <em>him</em>, that <em>he</em> may be thine, may grow up unto thee, fear thee, love thee, always know thee for <em>his</em> Creator, and come, by thy guidance, through the holy laver of regeneration to the land of everlasting life. Grant this for the sake of Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '90103d90-9da0-5a46-b414-5feb1683b5a5',
    section: 'The Church',
    title: 'For Those to Be Confirmed',
    source: 'The Priest’s Prayer Book (1906), p. 25',
    paragraphs: [
      'O God, the giver of heavenly might and increase, who by the power of thy Holy Spirit dost confirm the first efforts of feeble souls; grant, we beseech thee, through his anointing, cleansing of body and soul to thy servants, who come to Confirmation, that through it all pollution of their ghostly enemies may depart from them. Let there be no room in them for spiritual wickednesses, no failure of ghostly strength, no lurking place for secret sins, but, as they come unto thee in faith, confirm them by the operation of the Holy Ghost; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'c64efd53-8b45-5787-b7ec-3483a0dc4b4c',
    section: 'The Nation',
    title: 'In Time of War',
    source: 'A Book of Offices and Prayers (1927), p. 152',
    paragraphs: [
      'O Lord God of infinite mercy, we humbly beseech thee to look in compassion upon this nation now involved in war. Reckon not against us our many iniquities; pardon our offences, and especially our neglect and forgetfulness of thee. Look in mercy on those immediately exposed to peril, conflict, sickness and death; comfort the prisoners, relieve the sufferings of the wounded, and show mercy to the dying. Give strength to those who minister in hospital and camp, and hope to those who throughout the land are in anxiety or sorrow. Finally, we beseech thee to dispose our hearts and the hearts of those with whom we are in conflict to moderation, to remove all the causes and occasions of war, and of thy great goodness to establish perpetual peace among the nations; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'a4f9ee64-0afd-50d8-aea0-dce12f47a232',
    section: 'Social Order',
    title: 'For Merchants',
    source: 'The Primer (1553), p. 458',
    paragraphs: [
      'Almighty God, maker and disposer of all things, which hast placed thy creatures necessary for the use of men in divers lands and sundry countries, yea, and that unto this end, that all kinds of men should be knit together in unity and love, seeing we have all need one of another’s help, one country of another country’s commodity, one realm of another realm’s gifts and fruits: We beseech thee to preserve and keep all such as travel either by land or sea, for the getting of things that be necessary for the wealth of the realms or countries where they dwell, and not to bring in vain trifles and unprofitable merchandise to the enticing and impoverishing the commonwealth. Give them, gracious Lord, safe passage both in their going and coming, that they having prosperous journeys may shew themselves thankful to thee, and beneficial to their neighbours, and so occupy their merchandise without fraud, guile, or deceit, that the commonwealth may prosper and flourish with the abundance of worldly things through their godly and righteous travails, unto the glory of thy name.',
    ],
  },
  {
    uuid: 'a46fcce4-410d-52b7-b06d-98c2a1e5a869',
    section: 'Social Order',
    title: 'For Harmony with Fellow Workers',
    source: 'The Priest’s Prayer Book (1906), p. 31',
    paragraphs: [
      'O God, who art love, grant to thy children who eat of thy bread to bear one another’s burdens in perfect goodwill, that thy peace which passeth all understanding may keep our hearts and minds in Christ Jesus our Lord; who liveth and reigneth with thee and the Holy Ghost, one God, world without end.',
    ],
  },
  {
    uuid: 'a06e35b6-09e0-5d09-955a-bb019618657d',
    section: 'Social Order',
    title: 'For a Social Gathering',
    source: 'A Book of Offices (1917), p. 162',
    paragraphs: [
      'O God, who makest manifest to us in thy servants the signs of thine own presence; Send forth upon us the Spirit of love; that by the coming together of our brethren and fellow-servants, thy bountiful grace may be increased in ourselves; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '64844bd7-e93d-532a-bf9d-82450c1004b5',
    section: 'Family and Personal Life',
    title: 'For a Couple Desiring Children',
    source: 'The Book of Common Prayer (1662)',
    paragraphs: [
      'O merciful Lord, and heavenly Father, by whose gracious gift mankind is increased: We beseech thee, assist with thy blessing these two persons, that they may both be fruitful in procreation of children, and also live together so long in godly love and honesty, that they may see their children christianly and virtuously brought up, to thy praise and honour; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '7b8b0f72-88de-5ebf-b458-818e6a05d554',
    section: 'Family and Personal Life',
    title: 'A Prayer When Childless',
    source:
      'John Frederick Starck, Daily Hand-Book, tr. Joseph Stump (1904), pp. 113–115',
    paragraphs: [
      'Lord, Lord, what wilt thou give me, seeing I go childless? O my God, I see how thou hast bestowed the blessing of wedlock upon others in abundant measure, but from me thou hast thus far withheld it. Lord, Lord, grant that I may resign myself to thy will, and bear my trial patiently. I know that thou art an almighty God, and that, if thou wilt, thou canst easily make me fruitful and give me children. I know also that thou art a gracious God, who lovest me and who hast never denied me thy favor.',
      'But if thou wilt not give me the joy of having children, grant that I may all the more rejoice in thee, love thee fervently, and find all my joy and delight in thee.',
      'Lord, bestow a child upon me, then will I thank thee for the gift all my life, and bring it up to thy praise and glory. Let me not be envious when I see other homes which thou hast filled with children, but let me show all the more love and mercy to poor and forsaken little ones, and clothe them, care for them, provide for them.',
      'And now let thy mercy, O Lord, be upon us, according as we hope in thee. Gladden me, comfort me, help me. Lord, I have poured out my heart before thee. I beseech thee, do as thou wilt, and as is best for me! Grant that I may possess my soul in patience, till thou sendest the help I crave.',
    ],
  },
  {
    uuid: '792865ed-9e27-5bd4-8f3f-5fdb9b5bb88a',
    section: 'Family and Personal Life',
    title: 'For a Newborn Child',
    source: 'The Priest’s Prayer Book (1906), p. 139',
    paragraphs: [
      'O God, who didst send thine only-begotten Son into the world as a little child; mercifully look upon this infant, and protect <em>him</em> with thy heavenly grace; vouchsafe unto <em>him</em> soundness of body and mind, and grant that <em>he</em>, increasing in wisdom and stature, may evermore find favour with thee; through the same Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '337217fd-0222-548f-b851-2e4c574f4fac',
    section: 'Family and Personal Life',
    title: 'For My Father and Mother',
    source: 'Christian Prayers and Meditations (1578), p. 483',
    paragraphs: [
      'Lord God, whose will it is, that next thyself we should yield most honour to our fathers and mothers: forasmuch as, among the duties of natural love, it is not the least to sue unto thy goodness for the welfare of our parents; I beseech thee, preserve my father and mother, with all their household, first, in the love of thy religion, and next, in safety from all incumbrance and grief both of body and mind.',
      'And unto me grant, that they may not have any trouble by my means: and finally, that I may enjoy the favour of them, and they the favour of thee, which art the sovereign Father of all.',
    ],
  },
  {
    uuid: '91267f5a-91fe-5e98-b5d7-7d435f4cc446',
    section: 'Family and Personal Life',
    title: 'For Friends',
    source: 'The Priest’s Prayer Book (1906), p. 28',
    paragraphs: [
      'O God, who hast poured the gift of charity into the hearts of thy faithful people through the grace of the Holy Spirit; grant unto thy servants, for whom we entreat thy mercy, health of soul and body, that they may love thee with all their strength, and with all their love accomplish thy will; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'f0f4b0dc-91cb-53b6-8522-da045d32ea52',
    section: 'Family and Personal Life (Throughout the Day)',
    title: 'On Returning Home',
    source: 'Christian Prayers and Meditations (1578), p. 443',
    paragraphs: [
      'O how excellent and joyful shall our returning home be into the everlasting quiet and blessed house of heaven, where there is no trouble nor incumbrance at all. All the mirth and gladness of this world is but a shadow, in comparison of the pleasures that are there. Nothing, O Lord, is liker to thy holy nature, than the mind that is settled in quietness. Thou hast called us into that quietness and peace of thine, from out of the turmoils of this world, as it were, from out of storms into a haven: which is such a peace, as the world cannot give, and as passeth all capacity of man.',
      'Houses are builded for us to repair into, from the annoyance of the weather, from the cruelty of beasts, and from the waves and turmoils of this troublous world.',
      'Grant now, O most merciful Father, that, through thy singular goodness, our bodies may so resort into them from our outward doings, as our minds may yield themselves obedient unto thee without striving: and that they may the better and more quietly exalt themselves into that sovereign rest of thine above. Grant, that nothing may disturb and disquiet them here beneath: but that all things may be quiet and calm through that peace of thine. The peace of Christ be to this house, and to all that dwell therein.',
    ],
  },
  {
    uuid: 'e359b307-4559-5387-bd97-92b80a28b2a8',
    section: 'Family and Personal Life (Throughout the Day)',
    title: 'At the Setting of the Sun',
    source: 'Christian Prayers and Meditations (1578), p. 444',
    paragraphs: [
      'Wretched are they, O Lord, to whom thy day-sun goeth down, I mean that sun of thine, which never setteth to thy saints, but is always at the noon-point with them, ever bright, and ever shining. A droopy night ever deepeth the minds of them, even at high noontide, which depart from thee. But unto them, that are conversant with thee, it is continually clear day-light. This day-sun, that shineth in the sky, goeth and cometh by turns: but thou (if we love thee indeed) dost never go away from us. O that thou wouldest remove away this impediment of sin from us, that it might always be day-light in our hearts!',
    ],
  },
  {
    uuid: '1b76bae7-ea13-521e-ae74-282e8eba8ea4',
    section: 'Personal Devotion',
    title: 'For a Sufficient Living',
    source: 'The Primer (1553), p. 473',
    paragraphs: [
      'Although I doubt not of thy fatherly provision for this my poor and needy life, yet forasmuch as thou hast both commanded and taught me by thy dear Son to pray unto thee for things necessary for this my life, I am bold at this present to come unto thy divine majesty, most humbly beseeching thee, that as thou hast given me life, so thou wilt give me meat and drink to sustain the same: again, as thou hast given me a body, so thou wilt give me clothes to cover it, that I having sufficient for my living, may the more freely and with the quieter mind apply myself unto thy service and honour.',
    ],
  },
  {
    uuid: '983307dd-e8bd-577f-a5cc-b8efc917db1f',
    section: 'Personal Devotion',
    title: 'In Prosperity',
    source: 'The Primer (1553), p. 479',
    paragraphs: [
      'Most merciful Father, which hast of thy gracious mercy, without my deserving, endued me abundantly with many gracious gifts, both spiritually and bodily, and hast hitherto preserved me from innumerable perils and dangers, both of soul and body, and hast at this present bestowed upon me bodily health, wealth, and abundance of worldly substance, I most heartily thank thee: beseeching thee most humbly, so to illuminate my mind that I may in all things be thankful unto thee for thy great benefits, and also during my life may freely bestow thy gracious gifts, to the glorifying of thy holy name, the advancement of thy honour, and profit of my neighbour. Grant this, most merciful Father, for thy Son Jesus Christ’s sake, our only Saviour and Mediator.',
    ],
  },
  {
    uuid: '029ab969-35bf-5e6b-a339-edfa5b9df8e4',
    section: 'Personal Devotion',
    title: 'In Adversity',
    source: 'The Primer (1559), p. 106',
    paragraphs: [
      'O Lord God, without whose will and pleasure a sparrow doth not fall upon the ground: seeing it is thy will and permission, that I should be in this misery and adversity; seeing also, that thou dost punish me with adversity, not to destroy me and cast me away, but to call me to repentance, and to save me, (for whom thou lovest, him doth thou chastise;) furthermore, seeing affliction and adversity worketh patience, and whosoever patiently beareth tribulation, is made like unto our Saviour Christ, our head; finally, seeing that in all tribulation and adversity I am in assurance of comfort at thy gracious hand, for thou hast commanded me to call upon thee in the time of tribulation, and hast promised to hear and succour me: grant me therefore, O almighty God, and merciful Father, in all trouble and adversity to be quiet, without impatience and murmuring, without discouraging and desperation, to praise and magnify thee, to put my whole trust and confidence in thee; for thou never forsakest them that trust in thee, but workest all for the best to them that love thee, and seek the glory of thy holy name. To thee be glory for ever and ever.',
    ],
  },
  {
    uuid: 'ecd97017-7471-5046-8bb0-c70fb9d08860',
    section: 'Personal Devotion',
    title: 'Against Despair',
    source: 'The Priest’s Prayer Book (1906), p. 130',
    paragraphs: [
      'Many a one there be that say of my soul, There is no help for him in his God: but thou, O Lord, art my defender, thou art my worship, and the lifter up of my head. Depart not from me in the time of my need, but defend thou me until this tyranny be overpast; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '55170851-fb74-5629-9ed1-db115803d7af',
    section: 'Personal Devotion',
    title: 'Against Sins of the Tongue',
    source: 'The Priest’s Prayer Book (1906), p. 132',
    paragraphs: [
      'We beseech thee, O Lord Jesu, by those sacred words which in thy last agony thou didst utter upon the Cross, that thou wouldest keep our tongues from evil, and our lips that they speak no guile, that as thy holy Angels ever sing thy praises in heaven, so with our tongues may we at all times glorify thee on earth; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
  },
  {
    uuid: '07880d48-ddae-58c3-a8a0-230dfc60b333',
    section: 'Personal Devotion',
    title: 'Against Evil Thoughts',
    source: 'The Priest’s Prayer Book (1906), p. 132',
    paragraphs: [
      'O most merciful and gracious Lord God, we beseech thee to hear our prayers and to deliver our hearts from the temptation of evil thoughts, that by thy goodness we may become a fitting habitation for thy Holy Spirit; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'd8b57e65-471a-57fd-a44f-7c94848b56ee',
    section: 'Personal Devotion',
    title: 'Against Perplexing Thoughts',
    source: 'Samuel Johnson, Prayers and Meditations, p. 151',
    paragraphs: [
      'O Lord, my Maker, and Protector, who hast graciously sent me into this world to work out my salvation, enable me to drive from me all such unquiet and perplexing thoughts as may mislead or hinder me in the practice of those duties which thou hast required. When I behold the works of thy hands, and consider the course of thy providence, give me grace always to remember that thy thoughts are not my thoughts, nor thy ways my ways. And while it shall please thee to continue me in this world, where much is to be done, and little to be known, teach me, by thy Holy Spirit, to withdraw my mind from unprofitable and dangerous inquiries, from difficulties vainly curious, and doubts impossible to be solved. Let me rejoice in the light which thou hast imparted, let me serve thee with active zeal and humble confidence, and wait with patient expectation for the time in which the soul which thou receivest shall be satisfied with knowledge. Grant this, O Lord, for Jesus Christ’s sake.',
    ],
  },
  {
    uuid: 'e84347d2-9850-5a33-80f5-6bff20d9a735',
    section: 'Personal Devotion',
    title: 'For Moral Courage',
    source: 'A Book of Offices and Prayers (1927), p. 106',
    paragraphs: [
      'Heavenly Father, thou knowest the weakness and cowardliness of my heart. Thou knowest how much I care for the opinion of men. Help me, I beseech thee, to care more for what will please thee. Make me strong and courageous that I may never be afraid to do my duty. Give me grace and courage to speak when and as I should. Let me never shrink from my duty through the fear of man. Let the love of Jesus fill my heart, that in his strength I may be strong. Give me the constant guidance and assistance of thy Holy Spirit. I ask all in the name and for the sake of thy dear Son, Jesus Christ.',
    ],
  },
  {
    uuid: '1fd4dde0-0b57-54e4-8708-5018b0ed1d4a',
    section: 'Death, the Departed, and the Communion of Saints',
    title: 'For the Dying',
    source: 'A Book of Offices and Prayers (1927), p. 185',
    paragraphs: [
      'O almighty and everlasting God, in whose hands are the issues of life, and whose infinite wisdom ordereth all things for the best to them that love thee; Look down with fatherly eye on thy child whom thou hast touched with thine hand. Support <em>him</em> by thy grace, confirm <em>his</em> faith, increase <em>his</em> hope, and perfect <em>his</em> love. Strengthen <em>him</em> with thy Spirit in the inner man that Christ may dwell in <em>his</em> heart through faith. Make <em>him</em> to know the love of Christ that passeth knowledge. And when it shall please thee to call <em>him</em> to thyself, carry <em>him</em> safely through the valley of the shadow of death through which our loving Saviour hath passed before us. And finally receive <em>him</em> into those heavenly mansions which the same Lord hath gone to prepare; where no fear shall trouble <em>him</em>, no pain distress <em>him</em>, no anxiety disturb <em>him</em>, no infirmity afflict <em>him</em>; where perfect security, pure delight, and unceasing joy await all who truly love thee, in Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '9b713f9a-b23c-5c85-a754-7377b023e432',
    section: 'Death, the Departed, and the Communion of Saints',
    title: 'For a Dying Child',
    source: 'A Book of Offices and Prayers (1927), p. 187',
    paragraphs: [
      'O Lord Jesus Christ, who didst take little children in thine arms and bless them; Bless, we beseech thee, this child; take <em>him</em> into the arms of thine everlasting mercy. Keep <em>him</em> from all evil, and bring <em>him</em> into the company of those who ever behold the face of thy Father which is in heaven, with whom, and the Holy Spirit thou livest and reignest ever, one God, world without end.',
    ],
  },
  {
    uuid: 'fe25a7be-aa6e-5f09-9cdd-17e723209c35',
    section: 'Death, the Departed, and the Communion of Saints',
    title: 'On the Death of a Child',
    source: 'The Priest’s Prayer Book (1906), p. 148',
    paragraphs: [
      'O Lord Jesu Christ, who takest the righteous away from the evil to come, and hast been pleased to call a child from this family unto thyself; comfort, we beseech thee, the hearts of <em>his</em> parents; and as thou gavest thy beloved disciple to console thy blessed Mother when she stood by thy Cross, so now grant that these mourners may be consoled by the ministry of thy holy Word; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
  },
  {
    uuid: '9809092b-c95d-5d2e-99f9-cfd8a17c39f9',
    section: 'Thanksgivings',
    title: 'For the Recovery of Sight',
    source: 'Samuel Johnson, Prayers and Meditations, p. 20',
    paragraphs: [
      'Almighty God, who hast restored light to my eye, and enabled me to pursue again the studies which thou hast set before me; teach me, by the diminution of my sight, to remember that whatever I possess is thy gift, and by its recovery, to hope for thy mercy: and, O Lord, take not thy Holy Spirit from me; but grant that I may use thy bounties according to thy will, through Jesus Christ our Lord.',
    ],
  },
];
