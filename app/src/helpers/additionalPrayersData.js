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
  "Who livest.") are written out as it directs. "Amen." is added when shown.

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
];
