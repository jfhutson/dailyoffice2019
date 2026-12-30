/*
  Occasional prayers from other books
  ===================================
  Traditional prayers for occasions the Prayer Book's Occasional Prayers don't
  name, offered with them when the reader turns them on (see
  additionalPrayers.js). `section` is the name of the section of the Occasional
  Prayers that each belongs in.

  `paragraphs` are the source's own words, in its traditional English. Changed
  from the source: capitals follow the Prayer Book ("thee", "thy"), places for a
  name are left out, and the endings that The Priest's Prayer Book shortens
  ("Through.", "Who livest.") are written out as it directs. "Amen." is added
  when shown. The prayers from the Gelasian Sacramentary and the Leofric Missal
  are translated here from the Latin.

  `contemporary` is the same prayer in contemporary language, edited by Claude
  and kept as close to the source as the 2019 Prayer Book keeps to its own
  traditional forms, in its manner: "who didst send" becomes "you sent", "Holy
  Ghost" "Holy Spirit", "beseech" "pray" or nothing, with American spelling.

  `url` is the source's page in a scan of the book, or else the book's text.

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
    url: 'https://archive.org/details/bookofofficesser00epis/page/n178',
    paragraphs: [
      'O Lord Jesus Christ, who didst say unto thy disciples, Come ye apart into a desert place and rest a while; Grant, we beseech thee, to thy servants now gathered together, so to seek thee whom our souls desire to love, that we may both find thee and be found of thee. Grant such love and such wisdom to accompany the words which shall be spoken in thy name, that they may not fall to the ground, but may be helpful in leading us onward through the toils of our pilgrimage to that rest which remaineth, where, nevertheless, they rest not day nor night from thy perfect service; who livest and reignest God for ever and ever.',
    ],
    contemporary: [
      'O Lord Jesus Christ, you said to your disciples, “Come away into a desert place and rest a while”: Grant to your servants now gathered together so to seek you, whom our souls desire to love, that we may both find you and be found by you. Grant such love and such wisdom to accompany the words which shall be spoken in your Name, that they may not fall to the ground, but may be helpful in leading us onward through the toils of our pilgrimage to that rest which remains, where, nevertheless, they rest not day nor night from your perfect service; for you live and reign, God for ever and ever.',
    ],
  },
  {
    uuid: '43b75ac0-f77c-51d9-8b67-66cbe8521e12',
    section: 'The Church',
    title: 'For Those Between Whom There Is Jealousy',
    source: 'A Book of Offices (1917), p. 168',
    url: 'https://archive.org/details/bookofofficesser00epis/page/n177',
    paragraphs: [
      'O Lord Jesus Christ, grant that those who are tempted to estrangement one from another, by consideration and private interest or party feeling, may so devoutly cherish the unity of the Spirit wherewith they are called, that, losing the consciousness of self in the adoration of thy glorious Majesty, they fail not of their portion in the communion of saints when thy kingdom shall be revealed.',
    ],
    contemporary: [
      'O Lord Jesus Christ, grant that those who are tempted to estrangement from one another, by consideration and private interest or party feeling, may so devoutly cherish the unity of the Spirit in which they are called, that, losing the consciousness of self in the adoration of your glorious Majesty, they may not fail of their portion in the communion of saints when your kingdom shall be revealed.',
    ],
  },
  {
    uuid: '7e1b2f9e-1119-5ea9-aaeb-b68dfe955d83',
    section: 'Creation',
    title: 'For Fair Weather',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n81',
    paragraphs: [
      'O Almighty Lord God, who for the sin of man didst once drown all the world, except eight persons, and afterward of thy great mercy didst promise never to destroy it so again: We humbly beseech thee, that although we for our iniquities have worthily deserved a plague of rain and waters, yet upon our true repentance thou wilt send us such weather, as that we may receive the fruits of the earth in due season; and learn both by thy punishment to amend our lives, and for thy clemency to give thee praise and glory; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Almighty Lord God, for the sin of man you once drowned all the world, except eight persons, and afterward in your great mercy you promised never to destroy it so again: We humbly pray that, although we for our iniquities have worthily deserved a plague of rain and waters, yet upon our true repentance you will send us such weather that we may receive the fruits of the earth in due season; and learn both by your punishment to amend our lives, and for your clemency to give you praise and glory; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '09da541e-a700-5840-bd38-a9674e51a998',
    section: 'Creation',
    title: 'In Danger from Floods',
    source: 'Wilhelm Loehe, Seed-Grains of Prayer, p. 332',
    url: 'https://archive.org/details/seedgrainsofpray00lh/page/n345',
    paragraphs: [
      'O Lord, great God, mighty in counsel and powerful to do, who holdest in thy hand all creatures, heaven and earth, seas and oceans, and canst command them with a sign; have regard unto our great need and the extreme danger into which we have now come. Be with us, that the floods do not drown us nor the deeps swallow us up. Lord Jesus Christ, thou art he whom wind and wave obey. Rebuke the threatening of the waters and the noise of the high waves for us now. Speak but the word, and we are saved, and we will give thanks unto thee for thy grace and the miraculous help which thou shewest unto the children of men, praising thee now and to all eternity.',
    ],
    contemporary: [
      'O Lord, great God, mighty in counsel and powerful in deed, you hold in your hand all creatures, heaven and earth, seas and oceans, and can command them with a sign: Have regard for our great need and the extreme danger into which we have now come. Be with us, that the floods may not drown us nor the deeps swallow us up. Lord Jesus Christ, you are he whom wind and wave obey. Rebuke the threatening of the waters and the noise of the high waves for us now. Speak but the word, and we are saved, and we will give thanks to you for your grace and the miraculous help which you show to the children of men, praising you now and to all eternity.',
    ],
  },
  {
    uuid: 'ae03bad3-1c60-5986-88a2-77813d237a6d',
    section: 'Creation',
    title: 'In a Storm at Sea',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n607',
    paragraphs: [
      'O most powerful and glorious Lord God, at whose command the winds blow, and lift up the waves of the sea, and who stillest the rage thereof: We thy creatures, but miserable sinners, do in this our great distress cry unto thee for help: Save, Lord, or else we perish. We confess, when we have been safe, and seen all things quiet about us, we have forgot thee our God, and refused to hearken to the still voice of thy word, and to obey thy commandments: But now we see how terrible thou art in all thy works of wonder; the great God to be feared above all: And therefore we adore thy Divine Majesty, acknowledging thy power, and imploring thy goodness. Help, Lord, and save us for thy mercy’s sake in Jesus Christ thy Son, our Lord.',
    ],
    contemporary: [
      'O most powerful and glorious Lord God, at your command the winds blow, and lift up the waves of the sea, and you still their raging: We your creatures, but miserable sinners, in this our great distress cry to you for help: Save, Lord, or else we perish. We confess that when we have been safe, and seen all things quiet about us, we have forgotten you our God, and refused to listen to the still voice of your Word, and to obey your commandments. But now we see how terrible you are in all your works of wonder, the great God to be feared above all; and therefore we adore your Divine Majesty, acknowledging your power, and imploring your goodness. Help, Lord, and save us for your mercy’s sake in Jesus Christ your Son, our Lord.',
    ],
  },
  {
    uuid: '3b712134-933a-5a4b-a5ff-de2e0d6a6fa6',
    section: 'Social Order',
    title: 'For Miners',
    source: 'A Book of Offices (1917), p. 174',
    url: 'https://archive.org/details/bookofofficesser00epis/page/n183',
    paragraphs: [
      'Almighty God, to whom darkness and light are both alike; Look upon all thy sons who labour under the earth; keep them mindful of thy presence and protect them in their labour; let no evil come near them; save them from all accident and suffering; and grant that they may serve thee so faithfully in this life, and in the darkness of their labour, that they may at last attain to the brightness of thy glory; through him who gave himself to labour and suffer for them, thy Son Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty God, to whom darkness and light are both alike: Look upon all your children who labor under the earth; keep them mindful of your presence and protect them in their labor; let no evil come near them; save them from all accident and suffering; and grant that they may serve you so faithfully in this life, and in the darkness of their labor, that they may at last attain to the brightness of your glory; through him who gave himself to labor and suffer for them, your Son Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'e3dee4f0-4cf0-5aa0-8031-2abc48bfcbee',
    section: 'Social Order',
    title: 'For Those Who Must Work on the Lord’s Day',
    source: 'A Book of Offices (1917), p. 175',
    url: 'https://archive.org/details/bookofofficesser00epis/page/n184',
    paragraphs: [
      'O Lord, have mercy upon all those who are required to continue in their work upon thy holy day. Draw their thoughts to thyself, and make them partakers of the benefits of the prayers and intercessions of thy holy Church. And grant to their employers grace to consider the needs of those whom thou hast made in thine image; that they who toil may fail not finally to attain to that rest which remaineth for the people of God; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Lord, have mercy upon all those who are required to continue in their work on your holy day. Draw their thoughts to yourself, and make them partakers of the benefits of the prayers and intercessions of your holy Church. And grant to their employers grace to consider the needs of those whom you have made in your image; that they who toil may not fail finally to attain to that rest which remains for the people of God; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '026a9c3a-e8c6-57d9-91c0-85e1373e8d62',
    section: 'Social Order',
    title: 'For Those Who Fish for Their Living',
    source: 'The Priest’s Prayer Book (1906), p. 46',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n63',
    paragraphs: [
      'O Lord Jesu Christ, who chosest fishers for thine Apostles, and didst twice grant them a miraculous draught, bless, we beseech thee, these nets for the service of mankind, and vouchsafe that those who use them may labour diligently and prosperously in their calling in this world, and that when the net of the kingdom of heaven is drawn to the shore they may in no wise be cast away, but may be gathered into thy vessels; through thy mercy, O our God, who art blessed and livest for evermore.',
    ],
    contemporary: [
      'O Lord Jesus Christ, you chose fishermen for your Apostles, and twice granted them a miraculous catch: Bless, we pray, these nets for the service of mankind, and grant that those who use them may labor diligently and prosperously in their calling in this world, and that when the net of the kingdom of heaven is drawn to the shore they may in no way be cast away, but may be gathered into your vessels; through your mercy, O our God, who are blessed and live for evermore.',
    ],
  },
  {
    uuid: 'ab1f2f51-bdd1-57e6-b284-522eb3583165',
    section: 'Social Order',
    title: 'For Landlords',
    source: 'The Primer (1553), p. 458',
    url: 'https://archive.org/details/twoliturgiesad1500chur/page/n483',
    paragraphs: [
      'The earth is thine, O Lord, and all that is contained therein; notwithstanding thou hast given the possession thereof unto the children of men, to pass over the time of their short pilgrimage in this vale of misery: We heartily pray thee, to send thy Holy Spirit into the hearts of them that possess the grounds, pastures, and dwelling places of the earth, that they, remembering themselves to be thy tenants, may not rack and stretch out the rents of their houses and lands, nor yet take unreasonable fines and incomes after the manner of covetous worldlings, but so let them out to other, that the inhabitants thereof may both be able to pay the rents, and also honestly to live, to nourish their families, and to relieve the poor: give them grace also to consider, that they are but strangers and pilgrims in this world, having here no dwelling place, but seeking one to come; that they, remembering the short continuance of their life, may be content with that that is sufficient, and not join house to house, nor couple land to land, to the impoverishment of other, but so behave themselves in letting out their tenements, lands, and pastures, that after this life they may be received into everlasting dwelling places: through Jesus Christ our Lord.',
    ],
    contemporary: [
      'The earth is yours, O Lord, and all that is contained in it; yet you have given the possession of it to the children of men, to pass over the time of their short pilgrimage in this vale of misery: We heartily pray you to send your Holy Spirit into the hearts of those who possess the grounds, pastures, and dwelling places of the earth, that they, remembering themselves to be your tenants, may not rack and stretch out the rents of their houses and lands, nor take unreasonable fines and payments in the manner of covetous worldlings, but may so let them out to others, that the inhabitants may be able both to pay the rents, and also honestly to live, to nourish their families, and to relieve the poor. Give them grace also to consider that they are but strangers and pilgrims in this world, having here no dwelling place, but seeking one to come; that they, remembering the short continuance of their life, may be content with what is sufficient, and not join house to house, nor couple land to land, to the impoverishment of others, but so conduct themselves in letting out their tenements, lands, and pastures, that after this life they may be received into everlasting dwelling places; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'dfbe8cb9-10f0-5311-9575-e812bc835685',
    section: 'Social Order',
    title: 'For Lawyers',
    source: 'The Primer (1553), p. 459',
    url: 'https://archive.org/details/twoliturgiesad1500chur/page/n484',
    paragraphs: [
      'We know, O Lord, that the law is good, if a man use it lawfully, given of thee as a singular gift unto the children of men for maintenance of godly orders, for putting away of iniquity and wrongs, for restoring of men unto their right, for the advancement of virtue, and punishment of vice: we most heartily pray thee, which art the lawgiver, which alone is able to save and to destroy, from whom also cometh all wisdom, and prudence, and knowledge, so to rule through the governance of thy Holy Spirit the hearts of lawyers, that they with discretion and indifferency hearing men’s causes being in controversy, and weighing them justly and truly according to the truth and equity of the law, may without partiality both faithfully give counsel, and also indifferently pronounce of all such causes as be brought unto them, and by no means suffer themselves to be corrupted with bribes and gifts, which blind the eyes of the wise and subvert true judgment: but grant them to walk so uprightly in all men’s matters, that they seeking with godly travails a quietness among men in this world, may after their departure from this troublous vale of misery enjoy everlasting rest and quietness in thy heavenly mansion, through Jesus Christ our Lord.',
    ],
    contemporary: [
      'We know, O Lord, that the law is good, if it is used lawfully, given by you as a singular gift to the children of men for the maintenance of godly order, for the putting away of iniquity and wrongs, for restoring to all their right, for the advancement of virtue, and the punishment of vice: We most heartily pray you, who are the lawgiver, who alone are able to save and to destroy, from whom also comes all wisdom, and prudence, and knowledge, so to rule through the governance of your Holy Spirit the hearts of lawyers, that they, with discretion and impartiality hearing the causes that are in controversy, and weighing them justly and truly according to the truth and equity of the law, may without partiality both faithfully give counsel, and also impartially pronounce on all such causes as are brought to them, and by no means allow themselves to be corrupted with bribes and gifts, which blind the eyes of the wise and subvert true judgment; but grant them to walk so uprightly in all these matters, that they, seeking with godly labors to bring quietness among people in this world, may after their departure from this troubled vale of misery enjoy everlasting rest and quietness in your heavenly mansion; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'fa4c0437-e07a-5337-a821-dd6d03245645',
    section: 'Social Order',
    title: 'For Foreign Students',
    source: 'A Book of Offices and Prayers (1927), p. 158',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n171',
    paragraphs: [
      'O God the Father of all mankind, we would remember before thee the men and women who come from many lands to study in our universities. Guide and protect them in the difficulties and temptations which beset them in their new surroundings. Keep alive in their hearts the love of all that is good in their home life, and give them also insight to appreciate and share that which is good in ours. Pardon the faults of temper and manners by which we so often offend them; and grant unto us true humility, love and patience that we may welcome them in the spirit of the Master whom we desire to serve.',
    ],
    contemporary: [
      'O God the Father of all mankind, we remember before you the men and women who come from many lands to study in our universities. Guide and protect them in the difficulties and temptations which beset them in their new surroundings. Keep alive in their hearts the love of all that is good in their home life, and give them also insight to appreciate and share that which is good in ours. Pardon the faults of temper and manners by which we so often offend them; and grant us true humility, love, and patience, that we may welcome them in the spirit of the Master whom we desire to serve.',
    ],
  },
  {
    uuid: 'f81ebf96-38df-5773-a35d-86815bf563b3',
    section: 'Those in Need',
    title: 'For a Woman with Child',
    source: 'A Book of Offices and Prayers (1927), p. 136',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n149',
    paragraphs: [
      'Almighty God, the Father of all mercy and comfort, graciously behold this thine handmaid; that by thy continual aid she, with her child, may be preserved from all perils and the fear of them. Bestow upon her, O good Lord, patience in her time of waiting and assist her with thy most merciful aid and protection in all her necessity, and grant that at the fulness of her time she may safely be delivered, to her joy and comfort, and to the glory of thy holy Name; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty God, the Father of all mercy and comfort, graciously behold this your servant; that by your continual aid she, with her child, may be preserved from all perils and the fear of them. Bestow upon her, O good Lord, patience in her time of waiting, and assist her with your most merciful aid and protection in all her necessity; and grant that at the fullness of her time she may safely be delivered, to her joy and comfort, and to the glory of your holy Name; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'b87ff9af-7da6-57d8-8855-36432ea19c1c',
    section: 'Those in Need',
    title: 'After a Miscarriage',
    source: 'The Priest’s Prayer Book (1906), p. 66',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n83',
    paragraphs: [
      'O Lord Jesu Christ, who wast conceived by the Holy Ghost, born of the Virgin Mary, and laid when an infant in the manger; have mercy upon this thy servant, whom thou hast been pleased to afflict with the loss of her offspring; grant her comfort in her sorrow, remission of her sins, and restoration to bodily health, and vouchsafe that her light affliction may work for her an exceeding and eternal weight of glory, through thy loving-kindness; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
    contemporary: [
      'O Lord Jesus Christ, you were conceived by the Holy Spirit, born of the Virgin Mary, and laid as an infant in the manger: Have mercy upon this your servant, whom you have been pleased to afflict with the loss of her offspring; grant her comfort in her sorrow, remission of her sins, and restoration to bodily health; and grant that her light affliction may work for her an exceeding and eternal weight of glory, through your loving-kindness; for with the Father and the Holy Spirit you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: '93f26027-4209-5420-bd55-71e1e2ff06b8',
    section: 'Those in Need',
    title: 'After an Accident',
    source: 'The Priest’s Prayer Book (1906), p. 70',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n87',
    paragraphs: [
      'O Lord Jesu Christ, who didst stretch out thine hand to save thine Apostle, Saint Peter, when sinking in the water; mercifully grant thy help unto this thy servant whom thou hast suffered to fall into affliction, and vouchsafe that <em>he</em>, calling upon thee in faith, may be restored by thy loving-kindness; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
    contemporary: [
      'O Lord Jesus Christ, you stretched out your hand to save your Apostle Saint Peter when he was sinking in the water: Mercifully grant your help to this your servant whom you have allowed to fall into affliction, and grant that <em>he</em>, calling upon you in faith, may be restored by your loving-kindness; for with the Father and the Holy Spirit you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: '1f48e1e5-5f79-5141-9cae-8641ea9d7ed9',
    section: 'Those in Need',
    title: 'After an Attempted Suicide',
    source: 'The Priest’s Prayer Book (1906), p. 78',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n95',
    paragraphs: [
      'O Almighty God, who givest us our life in this world that we may prepare for the life to come; have pity, we beseech thee, upon this thy servant, who would rashly have thrown away thy gift, and as thou hast in mercy defeated <em>his</em> designs, so do thou grant unto <em>him</em> time and grace for repentance; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Almighty God, you give us our life in this world that we may prepare for the life to come: Have pity, we pray, upon this your servant, who would rashly have thrown away your gift; and as you have in mercy defeated <em>his</em> designs, so grant <em>him</em> time and grace for repentance; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '2ae9dd4d-5295-5156-afae-b08ab8fcb7e9',
    section: 'Those in Need',
    title: 'For the Blind',
    source: 'The Priest’s Prayer Book (1906), p. 65',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n82',
    paragraphs: [
      'O Lord Jesu Christ, who didst open the eyes of the blind who prayed unto thee; mercifully grant that we, trusting in thy love, may so pass through the darkness of this present world, as at length to behold thy face in glory; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
    contemporary: [
      'O Lord Jesus Christ, you opened the eyes of the blind who prayed to you: Mercifully grant that we, trusting in your love, may so pass through the darkness of this present world, that at length we may behold your face in glory; for with the Father and the Holy Spirit you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: '482b42a1-896d-55f5-9056-737f3e1b3d6e',
    section: 'Those in Need',
    title: 'For the Deaf',
    source: 'The Priest’s Prayer Book (1906), p. 137',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n154',
    paragraphs: [
      'O Lord Jesu Christ, who at the intercession of thy disciples didst heal one that was deaf, and had an impediment in his speech; graciously hearken unto our prayers in behalf of this thy servant, and so open <em>his</em> ears unto discipline that <em>he</em> may in all things be ready to fulfil thy holy commandments; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
    contemporary: [
      'O Lord Jesus Christ, at the intercession of your disciples you healed one who was deaf, and had an impediment in his speech: Graciously hear our prayers on behalf of this your servant, and so open <em>his</em> ears to instruction that <em>he</em> may in all things be ready to fulfill your holy commandments; for with the Father and the Holy Spirit you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: '4cf0941b-92f7-581f-962c-5efa9bb16b8c',
    section: 'Those in Need',
    title: 'For Widows and Orphans',
    source: 'A Book of Offices (1917), p. 176',
    url: 'https://archive.org/details/bookofofficesser00epis/page/n185',
    paragraphs: [
      'O heavenly Father, we beseech thee to defend and protect the fatherless children and widows, and grant that the loss of their natural guardians may lead them to rely the more entirely on thy supernatural care, who wilt not leave comfortless such as faithfully seek thee; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O heavenly Father, we pray you to defend and protect the fatherless children and widows, and grant that the loss of their natural guardians may lead them to rely the more entirely on your supernatural care, for you will not leave comfortless those who faithfully seek you; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '06cc566d-89ec-5aef-9657-39ca3af29fa6',
    section: 'Those in Need',
    title: 'For Those Who Have None to Pray for Them',
    source: 'A Book of Offices (1917), p. 176',
    url: 'https://archive.org/details/bookofofficesser00epis/page/n185',
    paragraphs: [
      'O Lord Jesus Christ, who ever livest to make intercession for us, let thy mercy be extended to all those who have none upon earth to pray for them in thy Name, and bring them, for thine own sake, to a participation of thy grace on earth, that they may praise thee with all thy saints in thine everlasting glory.',
    ],
    contemporary: [
      'O Lord Jesus Christ, you ever live to make intercession for us: Let your mercy be extended to all those who have none on earth to pray for them in your Name, and bring them, for your own sake, to a participation in your grace on earth, that they may praise you with all your saints in your everlasting glory.',
    ],
  },
  {
    uuid: '84cb92b9-daa4-5653-9288-8db85930dd8a',
    section: 'Those in Need',
    title: 'For Those in Perplexity',
    source: 'A Book of Offices and Prayers (1927), p. 138',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n151',
    paragraphs: [
      'O Almighty God, who knowest our several necessities; Do thou of thy great mercy direct aright those thy children who are harassed by the manifold perplexities belonging to this world of darkness. Guide them with thy heavenly light, and provide for them such counsel as may best enable them to draw near to thee, that they may return if they have erred, and may go forward in the right way if they are hesitating, and may be received into thy glory when their perseverance hath been manifested; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Almighty God, you know our various necessities: In your great mercy direct aright those of your children who are harassed by the manifold perplexities belonging to this world of darkness. Guide them with your heavenly light, and provide for them such counsel as may best enable them to draw near to you, that they may return if they have erred, and may go forward in the right way if they are hesitating, and may be received into your glory when their perseverance has been shown; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '769ae4f3-0efe-5d1a-b9b2-201fba32fcb7',
    section: 'Those in Need',
    title: 'For Neglected Children',
    source: 'A Book of Offices and Prayers (1927), p. 94',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n107',
    paragraphs: [
      'Regard, O Lord God, with thy mercy, all destitute and neglected children, who live in homes of vice where thy Word is never read, and the voice of prayer is never heard. Raise up friends, we pray thee, who will seek them out, and bring them within the blessed influences and holy instruction of thy Church, that they may know thee, and walk in the way of eternal life; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Regard, O Lord God, with your mercy, all destitute and neglected children, who live in homes of vice where your Word is never read, and the voice of prayer is never heard. Raise up friends, we pray, who will seek them out, and bring them within the blessed influences and holy instruction of your Church, that they may know you, and walk in the way of eternal life; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '4570df35-d26e-5ced-9df9-f3590a32828e',
    section: 'Those in Need',
    title: 'For Those Leaving Their Native Country',
    source: 'The Priest’s Prayer Book (1906), p. 20',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n37',
    paragraphs: [
      'O God, who didst send thy servant Joseph into Egypt to prepare food for his father and his brethren against the day of famine and necessity, and bringing them into the land of Goshen didst nourish them there; mercifully guard and guide these thy servants who are leaving this their native country to seek employment and sustenance in a foreign land. Prosper their undertaking, and keep them in all thy ways, and so nourish them, of thy goodness, in things spiritual and temporal, that they, knowing themselves to be strangers and pilgrims upon earth, may at length attain unto the pleasant land wherein is the heavenly Jerusalem, and there be filled with thy bounty; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God, you sent your servant Joseph into Egypt to prepare food for his father and his brothers against the day of famine and necessity, and bringing them into the land of Goshen you nourished them there: Mercifully guard and guide these your servants who are leaving this their native country to seek employment and sustenance in a foreign land. Prosper their undertaking, and keep them in all your ways, and so nourish them, of your goodness, in things spiritual and temporal, that they, knowing themselves to be strangers and pilgrims on earth, may at length attain to the pleasant land where the heavenly Jerusalem is, and there be filled with your bounty; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '223995c8-2955-5400-800a-2c5d564bf143',
    section: 'Those in Need',
    title: 'For Those at Sea',
    source: 'The Priest’s Prayer Book (1906), p. 218',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n235',
    paragraphs: [
      'O Lord God Almighty, who walkest upon the wings of the wind, and bindest the floods from overflowing; mercifully protect thy servants from perils in the sea, as thou didst save Noah in the ark, Peter when he was sinking, and Paul in time of shipwreck, that they may always praise thy holy Name, and when they leave their ships may follow thy Son for evermore; through the same Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Lord God Almighty, you walk upon the wings of the wind, and restrain the floods from overflowing: Mercifully protect your servants from perils in the sea, as you saved Noah in the ark, Peter when he was sinking, and Paul in time of shipwreck, that they may always praise your holy Name, and when they leave their ships may follow your Son for evermore; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'd4ef24c6-d7f5-5848-8c0e-7cc5220c85e4',
    section: 'Family and Personal Life',
    title: 'For Fathers and Mothers',
    source: 'The Primer (1553), p. 462',
    url: 'https://archive.org/details/twoliturgiesad1500chur/page/n487',
    paragraphs: [
      'The fruit of the womb and the multitude of children is thy gift and blessing, O Lord God, given to this end, that they may live to thy glory, and the commodity of their neighbour. Forasmuch therefore, as thou of thy goodness hast given me children, I beseech thee give me also grace to train them up even from their cradles in thy nurture and doctrine, in thy holy laws and blessed ordinances, that from their very young age they may know thee, believe in thee, fear, love, and obey thee, and diligently walk in thy commandments all the days of their life, unto the praise of thy glorious name: through Jesus Christ our Lord.',
    ],
    contemporary: [
      'The fruit of the womb and the multitude of children is your gift and blessing, O Lord God, given to this end, that they may live to your glory, and the good of their neighbor. Therefore, since you of your goodness have given me children, I pray you to give me also grace to train them up even from their cradles in your nurture and doctrine, in your holy laws and blessed ordinances, that from their very young age they may know you, believe in you, fear, love, and obey you, and diligently walk in your commandments all the days of their life, to the praise of your glorious Name; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '60f874e7-9320-5a55-8d3e-91f8889e5893',
    section: 'Family and Personal Life',
    title: 'A Woman’s Prayer When with Child',
    source: 'Christian Prayers and Meditations (1578), p. 544',
    url: 'https://archive.org/details/privateprayerspu00churuoft/page/n575',
    paragraphs: [
      'Thy wisdom and power shine forth in all thy works, O Lord; but yet much more great, more manifest, and more wonderful are they, in the shaping of man. Of how small beginning dost thou make so marvellous a living thing, shedding a soul into it, whose original is from heaven, to the intent he should long to return thither, as into his country.',
      'And now, that thou hast vouchsafed to make me, as it were, thy workhouse, wherein to fashion so singular a work, I most humbly and heartily thank thee, beseeching thee, that, as thou hast given me ability to conceive, so thou wilt give me strength to the perfecting of the thing that is in breeding, that I may safely both bear it and bring it forth. Truly thou, O merciful Father, hadst of thine own goodness made this work of child-bearing easy; but our sin hath made it sorrowful, and full of danger.',
      'O most gracious workman, let thy pitifulness amend the thing, which our sinfulness hath marred, and either abate my pain, that I may not have need of so great strength, tendance, and cunning; or else, increase my strength, power, and courage, that I may be able to overcome all the pain of my travail.',
    ],
    contemporary: [
      'Your wisdom and power shine forth in all your works, O Lord; but yet much more great, more manifest, and more wonderful are they in the shaping of man. From how small a beginning do you make so marvelous a living thing, shedding a soul into it, whose origin is from heaven, to the intent that he should long to return there, as into his own country.',
      'And now that you have been pleased to make me, as it were, your workshop, in which to fashion so singular a work, I most humbly and heartily thank you, asking you that, as you have given me ability to conceive, so you will give me strength for the perfecting of the child who is being formed, that I may safely both bear it and bring it forth. Truly you, O merciful Father, had of your own goodness made this work of child-bearing easy; but our sin has made it sorrowful, and full of danger.',
      'O most gracious workman, let your pity amend the thing which our sinfulness has marred, and either abate my pain, that I may not have need of such great strength, care, and skill; or else increase my strength, power, and courage, that I may be able to overcome all the pain of my labor.',
    ],
  },
  {
    uuid: '814ab8bd-41d5-580c-a5cf-fc851b658ac0',
    section: 'Family and Personal Life',
    title: 'At the Adoption of a Child',
    source: 'The Priest’s Prayer Book (1906), p. 213',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n230',
    paragraphs: [
      'O Lord our God, who through thy beloved Son, our Lord Jesus Christ, hast called us to be the children of God by adoption and the grace of thine Almighty and Holy Spirit, who hast said, I will be to him a Father, and he shall be to me a son; look down, O merciful King, from thy holy dwelling-place on these thy servants, and unite them as parents and child by thy Holy Spirit. Stablish them in thy love, bind them together with thy good favour, bless them in thy glory, confirm them in thy faith, that they may ever keep, and not make void, the promises of their lips, and thyself receive their pledge, which they have vowed before thee, that they may preserve it unbroken and truly unto their lives’ end, living unto thee, our living and very God, and may be heirs of thy heavenly kingdom; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Lord our God, through your beloved Son, our Lord Jesus Christ, you have called us to be the children of God by adoption and the grace of your Almighty and Holy Spirit, and you have said, “I will be to him a Father, and he shall be to me a son”: Look down, O merciful King, from your holy dwelling-place on these your servants, and unite them as parents and child by your Holy Spirit. Establish them in your love, bind them together with your good favor, bless them in your glory, confirm them in your faith, that they may ever keep, and not make void, the promises of their lips; and yourself receive their pledge, which they have vowed before you, that they may preserve it unbroken and truly to their lives’ end, living to you, our living and true God, and may be heirs of your heavenly kingdom; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '081c551d-ffbc-5491-b9f8-89c4e90f6009',
    section: 'Family and Personal Life',
    title: 'Before Building a House',
    source:
      'Book of Needs of the Holy Orthodox Church, tr. G. V. Shann (1894), ch. XXVIII',
    url: 'https://www.gutenberg.org/files/71513/71513-h/71513-h.htm#Chapter_XXVIII',
    paragraphs: [
      'O God Almighty, who didst make the heaven in understanding, and didst found the earth on its firmness, thou builder and creator of all; look upon thy servant, who purposeth, in the might of thy strength, to erect a house for habitation, and to set it up with a building. Do thou stablish the same on a firm rock, and, according to thy divine evangelical voice, so found it that neither wind nor water, nor anything whatsoever may be able to injure it. Be pleased to bring it to completion, and deliver them that desire to live therein from every snare of the enemy.',
      'For thine is the might, and thine is the kingdom, and the power, and the glory, of the Father, and of the Son, and of the Holy Ghost, now and ever, and to ages of ages.',
    ],
    contemporary: [
      'O God Almighty, you made the heavens in understanding, and founded the earth on its firmness, the builder and creator of all: Look upon your servant, who intends, in the might of your strength, to erect a house for habitation, and to set it up with a building. Establish it on a firm rock, and, according to your divine voice in the Gospel, so found it that neither wind nor water, nor anything whatsoever may be able to injure it. Be pleased to bring it to completion, and deliver those who desire to live there from every snare of the enemy.',
      'For yours is the might, and yours is the kingdom, and the power, and the glory, of the Father, and of the Son, and of the Holy Spirit, now and ever, and to ages of ages.',
    ],
  },
  {
    uuid: '741225fd-404a-5fd8-9115-e58d9c0a5e2f',
    section: 'Family and Personal Life',
    title: 'On Entering a New Home',
    source:
      'Charles Lewis Slattery, Prayers for Private and Family Use (1922), p. 35',
    url: 'https://archive.org/details/prayersforprivat00sla/page/n52',
    paragraphs: [
      'O Lord Jesus, who didst enter the home of thy friends in Bethany, sharing its sorrow and its joy; Enter, we pray thee, this house as its perpetual guest. Grant that mirth and gladness may be an offering to thee, even as prayer and praise. Grant to all who rest beneath this roof refreshment and strength whereby they may go forth to bolder service in thy Name. And should days of darkness befall, turn them, O Christ, to days of light, opening our eyes to see thy bright presence even in the blackness of this world’s night. And so, O Lord, lead us day by day to closer fellowship with thee, who art, with the Father and the Holy Spirit, the God of Love and Peace and Joy, world without end.',
    ],
    contemporary: [
      'O Lord Jesus, you entered the home of your friends in Bethany, sharing its sorrow and its joy: Enter, we pray, this house as its perpetual guest. Grant that mirth and gladness may be an offering to you, even as prayer and praise. Grant to all who rest beneath this roof refreshment and strength by which they may go forth to bolder service in your Name. And should days of darkness befall, turn them, O Christ, to days of light, opening our eyes to see your bright presence even in the blackness of this world’s night. And so, O Lord, lead us day by day to closer fellowship with you, who are, with the Father and the Holy Spirit, the God of Love and Peace and Joy, world without end.',
    ],
  },
  {
    uuid: '3f3e3bf8-ffc4-53b5-b0d3-b97d2028d5ec',
    section: 'Family and Personal Life',
    title: 'On Leaving a Home',
    source: 'Samuel Johnson, Prayers and Meditations, p. 147',
    url: 'https://archive.org/details/prayersmeditatio01john/page/n166',
    paragraphs: [
      'Almighty God, Father of all mercy, help me by thy grace, that I may with humble and sincere thankfulness remember the comforts and conveniences which I have enjoyed at this place, and that I may resign them with holy submission, equally trusting in thy protection when thou givest and when thou takest away. Have mercy upon me, O Lord, have mercy upon me.',
      'To thy fatherly protection, O Lord, I commend this family. Bless, guide, and defend them, that they may so pass through this world, as finally to enjoy in thy presence everlasting happiness, for Jesus Christ’s sake.',
    ],
    contemporary: [
      'Almighty God, Father of all mercy, help me by your grace, that I may with humble and sincere thankfulness remember the comforts and conveniences which I have enjoyed at this place, and that I may resign them with holy submission, equally trusting in your protection when you give and when you take away. Have mercy upon me, O Lord, have mercy upon me.',
      'To your fatherly protection, O Lord, I commend this family. Bless, guide, and defend them, that they may so pass through this world, as finally to enjoy in your presence everlasting happiness, for Jesus Christ’s sake.',
    ],
  },
  {
    uuid: '669daebd-2395-5d67-87fc-3d7c34d04965',
    section: 'Family and Personal Life',
    title: 'Before Any New Study',
    source: 'Samuel Johnson, Prayers and Meditations, p. 11',
    url: 'https://archive.org/details/prayersmeditatio01john/page/n30',
    paragraphs: [
      'Almighty God, in whose hands are all the powers of man; who givest understanding, and takest it away; who, as it seemeth good unto thee, enlightenest the thoughts of the simple, and darkenest the meditations of the wise, be present with me in my studies and inquiries.',
      'Grant, O Lord, that I may not lavish away the life which thou hast given me on useless trifles, nor waste it in vain searches after things which thou hast hidden from me.',
      'Enable me by thy Holy Spirit, so to shun sloth and negligence, that every day may discharge part of the task which thou hast allotted me; and so further with thy help that labour which, without thy help, must be ineffectual, that I may obtain, in all my undertakings, such success as will most promote thy glory, and the salvation of my own soul, for the sake of Jesus Christ.',
    ],
    contemporary: [
      'Almighty God, in whose hands are all the powers of man, you give understanding, and take it away; as it seems good to you, you enlighten the thoughts of the simple, and darken the meditations of the wise: Be present with me in my studies and inquiries.',
      'Grant, O Lord, that I may not squander the life which you have given me on useless trifles, nor waste it in vain searches after things which you have hidden from me.',
      'Enable me by your Holy Spirit so to shun sloth and negligence, that every day may discharge part of the task which you have allotted me; and so further with your help that labor which, without your help, must be ineffectual, that I may obtain, in all my undertakings, such success as will most promote your glory, and the salvation of my own soul, for the sake of Jesus Christ.',
    ],
  },
  {
    uuid: '3f48bfbd-a152-5e51-af6d-d7b966af2522',
    section: 'Family and Personal Life',
    title: 'Before Making a Will',
    source: 'The Priest’s Prayer Book (1906), p. 91',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n108',
    paragraphs: [
      'O Lord, whose loving-kindness is everlasting, and whose justice is infinite; mercifully grant thy Holy Spirit unto thy servant, that <em>he</em> may be a faithful steward of that which thou hast committed unto <em>his</em> charge, so as not to wrong any to whom <em>he</em> is bound by kindred or duty, and that showing compassion unto thy poor, <em>he</em> may obtain thy mercy; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Lord, whose loving-kindness is everlasting, and whose justice is infinite: Mercifully grant your Holy Spirit to your servant, that <em>he</em> may be a faithful steward of that which you have committed to <em>his</em> charge, so as not to wrong any to whom <em>he</em> is bound by kindred or duty, and that, showing compassion to your poor, <em>he</em> may obtain your mercy; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '7a8dcb2d-313e-57d7-abdc-19575fb9e0be',
    section: 'Family and Personal Life (Throughout the Day)',
    title: 'On Going Out',
    source: 'Christian Prayers and Meditations (1578), p. 443',
    url: 'https://archive.org/details/privateprayerspu00churuoft/page/n474',
    paragraphs: [
      'I must be fain to go abroad among the snares, which the devil, and his handservant the world, have laid for me: and I carry with me, besides, the stings of mine own flesh. Guide me, therefore, O thou most sure guide: be thou my leader, thou God of my welfare. Defend me, O Captain, from the trains and stales that are laid for me: that whatsoever things I shall meet with, I may make no more account of them than they are worthy of, but keep on my way, with mine eyes so fast fixed and settled upon thee alone, as I may not deal with anything further forth than it hath respect unto thee. Lord, shew me thy ways, and lead me in thy paths, for thy Son’s sake.',
    ],
    contemporary: [
      'I must go out among the snares which the devil, and his servant the world, have laid for me; and I carry with me, besides, the stings of my own flesh. Guide me, therefore, O most sure guide; be my leader, O God of my welfare. Defend me, O Captain, from the traps and lures that are laid for me; that whatever things I shall meet with, I may make no more account of them than they are worthy of, but keep on my way, with my eyes so fast fixed and settled upon you alone, that I may not deal with anything further than it has respect to you. Lord, show me your ways, and lead me in your paths, for your Son’s sake.',
    ],
  },
  {
    uuid: '2ad81eaf-ae5d-5d41-9801-6795bfab388e',
    section: 'Family and Personal Life (Throughout the Day)',
    title: 'At the Lighting of Candles',
    source: 'Christian Prayers and Meditations (1578), p. 445',
    url: 'https://archive.org/details/privateprayerspu00churuoft/page/n476',
    paragraphs: [
      'Great and thick darkness overwhelmeth our hearts, O Lord, until thy light do chase it away. Thy day-sun, O most wise Workmaster, is as the cresset of this bodily world: and unto the spiritual world the cresset is thy wisdom, from whence springeth the light, both of our bodies and of our souls. At the coming of the night upon the day thou hast given us candles for a remedy of the darkness: and for a remedy of our ignorance after sin, thou hast given us thy doctrine, which thy Son (who loveth us most dearly) hath brought down unto us.',
      'Wherefore, thou fountain and teacher of all truth, make us through both those lights to see such things, as may drive away the dimness of our minds. The light of thy countenance is sealed upon us, O Lord: thou hast put lightsomeness into our hearts. Thy word is a lantern to my feet, and a light to my paths.',
    ],
    contemporary: [
      'Great and thick darkness overwhelms our hearts, O Lord, until your light chases it away. Your sun, O most wise Maker, is as the lamp of this bodily world; and to the spiritual world the lamp is your wisdom, from which springs the light both of our bodies and of our souls. At the coming of the night upon the day you have given us candles as a remedy for the darkness; and as a remedy for our ignorance after sin, you have given us your doctrine, which your Son (who loves us most dearly) has brought down to us.',
      'Therefore, O fountain and teacher of all truth, make us through both those lights to see such things as may drive away the dimness of our minds. The light of your countenance is sealed upon us, O Lord; you have put gladness into our hearts. Your word is a lantern to my feet, and a light upon my path.',
    ],
  },
  {
    uuid: '77b30246-c8db-5092-b467-103cec8bbe09',
    section: 'Family and Personal Life (Throughout the Day)',
    title: 'When Sleepless',
    source: 'The Priest’s Prayer Book (1906), p. 138',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n155',
    paragraphs: [
      'O Lord God Almighty, whom Angels praise without ceasing day or night, and who hast framed the stars, that faint not in their watches; grant unto thy servant that, in the watches of the night <em>his</em> soul may be so stayed on thee, that <em>he</em> may continually praise and bless thy holy Name; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Lord God Almighty, Angels praise you without ceasing day or night, and you have framed the stars, that do not faint in their watches: Grant to your servant that, in the watches of the night, <em>his</em> soul may be so stayed on you, that <em>he</em> may continually praise and bless your holy Name; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '7f411a98-d0e3-577c-ab56-dd126238d070',
    section: 'Personal Devotion',
    title: 'Against Worldly Care',
    source: 'The Primer (1559), p. 104',
    url: 'https://archive.org/details/privateprayerspu00churuoft/page/n135',
    paragraphs: [
      'O most dear and tender Father, our defender and nourisher, endue us with thy grace, that we may cast off the great blindness of our minds, and carefulness of worldly things, and may put our whole study and care in keeping of thy holy law; and that we may labour and travail for our necessities in this life, like the birds of the air and the lilies of the field, without care. For thou hast promised to be careful for us, and hast commanded, that upon thee we should cast all our care, which livest and reignest world without end.',
    ],
    contemporary: [
      'O most dear and tender Father, our defender and nourisher, endue us with your grace, that we may cast off the great blindness of our minds, and anxiety for worldly things, and may put our whole study and care in keeping your holy law; and that we may labor and toil for our necessities in this life, like the birds of the air and the lilies of the field, without anxiety. For you have promised to care for us, and have commanded that upon you we should cast all our care; for you live and reign, world without end.',
    ],
  },
  {
    uuid: '9deaa51c-f866-5595-9cd3-55b7871e73a1',
    section: 'Personal Devotion',
    title: 'Against Envy',
    source: 'The Primer (1559), p. 105',
    url: 'https://archive.org/details/privateprayerspu00churuoft/page/n136',
    paragraphs: [
      'Lord, the inventor and maker of all things, and the disposer of thy gifts, which thou bestowest of thy bounteous liberality, giving to each man more than he deserveth, unto each man sufficiently, so that we have no cause of grudge or envy, sith thou givest unto all men of thine own, and unto such as deserve it not, and to each man sufficiently toward the heavenly blessedness: grant us, that we be not envious, but quietly content with thy judgment, and the disposing of thy gifts and benefits. Grant us to be thankful for that we receive, and not to murmur secretly with our selves against thy judgment and blessed will in bestowing thy free benefits; but rather, that we love and praise thy bounteous liberality, as well in others, as in our self, and always magnify thee, O Lord, the well of all gifts and goodness. To thee be glory for ever.',
    ],
    contemporary: [
      'Lord, the inventor and maker of all things, and the disposer of your gifts, you bestow them of your bounteous liberality, giving to each more than he deserves, to each sufficiently, so that we have no cause of grudge or envy, since you give to all of your own, and to such as do not deserve it, and to each sufficiently toward the heavenly blessedness: Grant that we may not be envious, but quietly content with your judgment, and the disposing of your gifts and benefits. Grant us to be thankful for what we receive, and not to murmur secretly within ourselves against your judgment and blessed will in bestowing your free benefits; but rather, that we may love and praise your bounteous liberality, as well in others as in ourselves, and always magnify you, O Lord, the well of all gifts and goodness. To you be glory for ever.',
    ],
  },
  {
    uuid: '4ff1d449-8f35-532b-af2f-69591a971df4',
    section: 'Personal Devotion',
    title: 'Against Anger',
    source: 'The Primer (1559), p. 105',
    url: 'https://archive.org/details/privateprayerspu00churuoft/page/n136',
    paragraphs: [
      'Lord Jesu Christ, which saidst, whosoever is angry with his brother, shall be guilty to judgment; which also dost reserve from time to time all vengeance and displeasure to thy secret and just judgment: Grant us, of thy great mercy, that by no manner occasion we fall not into disordering of ourself by anger and desire of revenging, but that we may alway remember, not only thy godly commandment, which chargeth us to do well to them that hate us, and to pray for them that say evil by us; but also, that we bear in mind thy holy example, which didst pray for them that cruelly crucified thee. To thee, with the Father and the Holy Ghost, be glory everlasting.',
    ],
    contemporary: [
      'Lord Jesus Christ, you said that whoever is angry with his brother shall be liable to judgment, and you reserve from time to time all vengeance and displeasure to your secret and just judgment: Grant us, of your great mercy, that on no occasion may we fall into disorder by anger and desire for revenge, but that we may always remember, not only your godly commandment, which charges us to do good to those who hate us, and to pray for those who speak evil of us; but also, that we may bear in mind your holy example, when you prayed for those who cruelly crucified you. To you, with the Father and the Holy Spirit, be glory everlasting.',
    ],
  },
  {
    uuid: 'dc6579ce-0f1f-5e71-889f-400f8a8546a9',
    section: 'Personal Devotion',
    title: 'For a Quiet Conscience',
    source: 'The Primer (1553), p. 469',
    url: 'https://archive.org/details/twoliturgiesad1500chur/page/n494',
    paragraphs: [
      'The wicked is like a raging sea which is never in quiet, neither is there any peace to the ungodly; but such as love thy law, O Lord, they have plenty of peace, they have quiet minds and contented consciences, which is the greatest treasure under the sun, given of thee to so many as seek it at thy hand with true faith and continual prayer. Give me, O Lord, that joyful jewel, even a quiet mind and a contented conscience, that I being free from the damnable accusations of Satan, from the crafty persuasions of the world, from the subtle enticements of the flesh, from the heavy curse of the law, and fully persuaded of thy merciful goodness toward me through faith in thy Son Christ Jesu, may quietly serve thee both bodily and ghostly, in holiness and righteousness all the days of my life.',
    ],
    contemporary: [
      'The wicked are like a raging sea which is never quiet, neither is there any peace for the ungodly; but those who love your law, O Lord, have plenty of peace; they have quiet minds and contented consciences, which is the greatest treasure under the sun, given by you to as many as seek it at your hand with true faith and continual prayer. Give me, O Lord, that joyful jewel, even a quiet mind and a contented conscience, that I, being free from the damnable accusations of Satan, from the crafty persuasions of the world, from the subtle enticements of the flesh, from the heavy curse of the law, and fully persuaded of your merciful goodness toward me through faith in your Son Christ Jesus, may quietly serve you both in body and in spirit, in holiness and righteousness all the days of my life.',
    ],
  },
  {
    uuid: 'fad371fb-ef94-5def-a1b7-517711657a48',
    section: 'Personal Devotion',
    title: 'After Time Ill Spent',
    source: 'Samuel Johnson, Prayers and Meditations, p. 12',
    url: 'https://archive.org/details/prayersmeditatio01john/page/n31',
    paragraphs: [
      'O Lord, in whose hands are life and death, by whose power I am sustained, and by whose mercy I am spared, look down upon me with pity. Forgive me, that I have this day neglected the duty which thou hast assigned to it, and suffered the hours, of which I must give account, to pass away without any endeavour to accomplish thy will, or to promote my own salvation. Make me to remember, O God, that every day is thy gift, and ought to be used according to thy command. Grant me, therefore, so to repent of my negligence, that I may obtain mercy from thee, and pass the time which thou shalt yet allow me, in diligent performance of thy commands, through Jesus Christ.',
    ],
    contemporary: [
      'O Lord, in whose hands are life and death, by whose power I am sustained, and by whose mercy I am spared, look down upon me with pity. Forgive me that I have this day neglected the duty which you have assigned to it, and allowed the hours, of which I must give account, to pass away without any endeavor to accomplish your will, or to promote my own salvation. Make me to remember, O God, that every day is your gift, and ought to be used according to your command. Grant me, therefore, so to repent of my negligence, that I may obtain mercy from you, and pass the time which you shall yet allow me in diligent performance of your commands; through Jesus Christ.',
    ],
  },
  {
    uuid: '6a5d6a4a-4180-56c2-921d-0fec8feac4c2',
    section: 'Thanksgivings',
    title: 'For Fair Weather',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n87',
    paragraphs: [
      'O Lord God, who hast justly humbled us by thy late plague of immoderate rain and waters, and in thy mercy hast relieved and comforted our souls by this seasonable and blessed change of weather: We praise and glorify thy holy Name for this thy mercy, and will always declare thy loving-kindness from generation to generation; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Lord God, you have justly humbled us by your late plague of immoderate rain and waters, and in your mercy you have relieved and comforted our souls by this seasonable and blessed change of weather: We praise and glorify your holy Name for this your mercy, and will always declare your loving-kindness from generation to generation; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '69b05caf-0467-54c3-acf1-c484731127ee',
    section: 'Thanksgivings',
    title: 'After a Storm at Sea',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n615',
    paragraphs: [
      'O most blessed and glorious Lord God, who art of infinite goodness and mercy: We thy poor creatures, whom thou hast made and preserved, holding our souls in life, and now rescuing us out of the jaws of death, humbly present ourselves again before thy Divine Majesty, to offer a sacrifice of praise and thanksgiving, for that thou heardest us when we called in our trouble, and didst not cast out our prayer, which we made before thee in our great distress: Even when we gave all for lost, our ship, our goods, our lives, then didst thou mercifully look upon us, and wonderfully command a deliverance; for which we, now being in safety, do give all praise and glory to thy holy Name; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O most blessed and glorious Lord God, you are of infinite goodness and mercy: We your poor creatures, whom you have made and preserved, holding our souls in life, and now rescuing us out of the jaws of death, humbly present ourselves again before your Divine Majesty, to offer a sacrifice of praise and thanksgiving, because you heard us when we called in our trouble, and did not cast out our prayer, which we made before you in our great distress. Even when we gave up all for lost, our ship, our goods, our lives, then you mercifully looked upon us, and wonderfully commanded a deliverance; for which we, now being in safety, give all praise and glory to your holy Name; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '412f83ce-f854-5b61-8fc1-84d92babb657',
    section: 'Thanksgivings',
    title: 'For a Sudden Great Joy',
    source:
      'Charles Lewis Slattery, Prayers for Private and Family Use (1922), p. 84',
    url: 'https://archive.org/details/prayersforprivat00sla/page/n101',
    paragraphs: [
      'O heavenly Father, the memorial of whose abundant kindness is from generation to generation; I bless thy Name for the joy with which on this day thou hast crowned my life. Grant me to live henceforth as becometh one to whom thou hast given honour and gladness; that, through loving and unselfish service to men, I may declare thy power, thy glory, and the mightiness of thy kingdom; through him who, when he was ready to mount the throne of his cross for the joy that was set before him, knelt most lovingly to wash the feet of his disciples, Jesus Christ, the radiant Master of the world, both now and evermore.',
    ],
    contemporary: [
      'O heavenly Father, the memorial of whose abundant kindness is from generation to generation: I bless your Name for the joy with which on this day you have crowned my life. Grant me to live henceforth as becomes one to whom you have given honor and gladness; that, through loving and unselfish service to others, I may declare your power, your glory, and the mightiness of your kingdom; through him who, when he was ready to mount the throne of his cross for the joy that was set before him, knelt most lovingly to wash the feet of his disciples, Jesus Christ, the radiant Master of the world, both now and evermore.',
    ],
  },
  {
    uuid: '74faddcd-10dc-5db0-9e04-aaa358d77d99',
    section: 'Those in Need',
    title: 'For a Woman Longing for a Child',
    source: 'The Gelasian Sacramentary (8th century), newly translated, p. 270',
    url: 'https://archive.org/details/gelasiansacrame00wilsgoog/page/n362',
    paragraphs: [
      'Almighty and everlasting God, who didst turn into joy the continual sighing of Hannah as she prayed unto thee, and didst make her fruitful: Mercifully fulfil the desire of thy handmaid, that she may conceive; and, to the praise of thy glory, graciously take away from her the reproach of barrenness; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty and everlasting God, you turned into joy the continual sighing of Hannah as she prayed to you, and made her fruitful: Mercifully fulfill the desire of your servant, that she may conceive; and, to the praise of your glory, graciously take away from her the reproach of barrenness; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '5be7dd94-6b5a-567c-9675-6d0fd9873441',
    section: 'Those in Need',
    title: 'For the Gift of a Child',
    source: 'The Gelasian Sacramentary (8th century), newly translated, p. 269',
    url: 'https://archive.org/details/gelasiansacrame00wilsgoog/page/n361',
    paragraphs: [
      'O God, who didst graciously hear thy servant Isaac when he entreated thee for his wife because she was barren, and didst grant that Rebekah should conceive: Mercifully hear the prayers of thy handmaid for the gift of a child; that the hope which she hath firmly set upon thy mercy may be confirmed by receiving that which she asketh; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God, you graciously heard your servant Isaac when he entreated you for his wife because she was barren, and granted that Rebekah should conceive: Mercifully hear the prayers of your servant for the gift of a child; that the hope which she has firmly set upon your mercy may be confirmed by receiving that which she asks; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'c400d588-a25a-5820-8f02-0b0b39379cf9',
    section: 'Those in Need',
    title: 'For a Child Beyond Hope',
    source: 'The Gelasian Sacramentary (8th century), newly translated, p. 269',
    url: 'https://archive.org/details/gelasiansacrame00wilsgoog/page/n361',
    paragraphs: [
      'O God, who by Abraham didst vouchsafe to make fruitful the womb of Sarah, that was as dead, so that even against hope a child was born to her: Graciously look upon the prayers of thy handmaid, who beseecheth thee because of her barrenness; and, after the manner of the fathers of old, grant unto her fruitfulness, and bless the child whom thou shalt give; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God, through Abraham you made fruitful the womb of Sarah, which was as good as dead, so that even against hope a child was born to her: Graciously look upon the prayers of your servant, who calls upon you because of her barrenness; and, after the manner of the fathers of old, grant her fruitfulness, and bless the child whom you shall give; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '7b08ca0e-d496-5fc6-aa89-18acb251293d',
    section: 'Those in Need',
    title: 'When Hope of a Child Is Failing',
    source: 'The Leofric Missal of Exeter, newly translated, p. 229',
    url: 'https://archive.org/details/leofricmissal0000fewa/page/n302',
    paragraphs: [
      'O God, who lookest with pity upon the distress of the barren, and dost wonderfully make them fruitful even when they have despaired: Mercifully grant that thy handmaid may obtain of thee the child whom of herself she hath no power to conceive; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God, you look with pity upon the distress of the barren, and wonderfully make them fruitful even when they have despaired: Mercifully grant that your servant may obtain from you the child whom of herself she has no power to conceive; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '93b10be8-e1fc-5986-94b6-261dec1960ab',
    section: 'Those in Need',
    title: 'For a Woman in Childbirth',
    source: 'The Priest’s Prayer Book (1906), p. 139',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n156',
    paragraphs: [
      'O Lord, who lookest always lovingly upon thy creatures; bow down thine ears to our prayers, and mercifully look upon thy servant suffering under great weakness of body; visit her with thy salvation, grant unto her the medicine of thy heavenly grace, and by thine almighty power preserve her offspring both in body and soul; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Lord, you look always lovingly upon your creatures: Bow down your ears to our prayers, and mercifully look upon your servant suffering under great weakness of body; visit her with your salvation, grant her the medicine of your heavenly grace, and by your almighty power preserve her offspring both in body and soul; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '9984016e-9ea5-59a1-8b55-d8b37c4ebfd3',
    section: 'Those in Need',
    title: 'For a Sick Child',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n374',
    paragraphs: [
      "O almighty God, and merciful Father, to whom alone belong the issues of life and death: Look down from heaven, we humbly beseech thee, with the eyes of mercy upon this child now lying upon the bed of sickness. Visit <em>him</em>, O Lord, with thy salvation; deliver <em>him</em> in thy good appointed time from <em>his</em> bodily pain, and save <em>his</em> soul for thy mercies’ sake: that, if it shall be thy pleasure to prolong <em>his</em> days here on earth, <em>he</em> may live to thee, and be an instrument of thy glory, by serving thee faithfully, and doing good in <em>his</em> generation; or else receive <em>him</em> into those heavenly habitations, where the souls of them that sleep in the Lord Jesus enjoy perpetual rest and felicity. Grant this, O Lord, for thy mercies' sake, in the same thy Son our Lord Jesus Christ, who liveth and reigneth with thee and the Holy Ghost, ever one God, world without end.",
    ],
    contemporary: [
      'O almighty God and merciful Father, to whom alone belong the issues of life and death: Look down from heaven, we humbly pray, with the eyes of mercy upon this child now lying upon the bed of sickness. Visit <em>him</em>, O Lord, with your salvation; deliver <em>him</em> in your good appointed time from <em>his</em> bodily pain, and save <em>his</em> soul for your mercies’ sake; that, if it shall be your pleasure to prolong <em>his</em> days here on earth, <em>he</em> may live to you, and be an instrument of your glory, by serving you faithfully, and doing good in <em>his</em> generation; or else receive <em>him</em> into those heavenly habitations, where the souls of those who sleep in the Lord Jesus enjoy perpetual rest and felicity. Grant this, O Lord, for your mercies’ sake, through your Son our Lord Jesus Christ, who lives and reigns with you and the Holy Spirit, one God, world without end.',
    ],
  },
  {
    uuid: 'afad3b95-aa5b-5a8f-b427-b5ed20b1fad7',
    section: 'Those in Need',
    title: 'For Parents Whose Child Is Sick',
    source: 'A Book of Offices and Prayers (1927), p. 178',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n191',
    paragraphs: [
      'O God most merciful and gracious, who hast taught us in thy holy word to cast all our care upon thee; Relieve, we pray thee, the anxiety of thy servants; and, that they may trust themselves and their dear child wholly unto thee, teach them ever more and more to know the greatness of thy love and sympathy, which thou hast revealed to us in thy Son, our Saviour Jesus Christ.',
    ],
    contemporary: [
      'O God most merciful and gracious, you have taught us in your holy Word to cast all our care upon you: Relieve, we pray, the anxiety of your servants; and, that they may trust themselves and their dear child wholly to you, teach them ever more and more to know the greatness of your love and sympathy, which you have revealed to us in your Son, our Savior Jesus Christ.',
    ],
  },
  {
    uuid: '84be62cb-7073-5178-84e2-3ef8ec271f48',
    section: 'Those in Need',
    title: 'For One in Severe Pain',
    source: 'A Book of Offices and Prayers (1927), p. 178',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n191',
    paragraphs: [
      'By thine overflowing mercy, heal, O merciful Lord, the pains, the weakness, and the increasing sickness of thy servant, whose strength faileth <em>him</em> through the sharpness of <em>his</em> sufferings; that being delivered <em>he</em> may gratefully give thanks unto thee; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'By your overflowing mercy, heal, O merciful Lord, the pains, the weakness, and the increasing sickness of your servant, whose strength fails <em>him</em> through the sharpness of <em>his</em> sufferings; that being delivered <em>he</em> may gratefully give thanks to you; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '8fd7ef37-c5ef-5484-96aa-580d3c9524d6',
    section: 'Those in Need',
    title: 'For One Who Is Unconscious',
    source: 'The Priest’s Prayer Book (1906), p. 138',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n155',
    paragraphs: [
      'O most merciful Lord Jesu Christ our Saviour, who, to do away our offences, didst not only bear cruel stripes, and shameful insults, and mocking, and a painful crown of thorns, but wast willing also to be fastened naked to the Cross like a thief; we pray thee, by these thy sufferings, that thou wouldest hear us in behalf of this thy servant, who, through weakness of mind and body, cannot now plead for <em>himself</em>. We pray thee, by the merits of thy bitter Passion and Death, that thou wouldest mercifully regard <em>his</em> infirmity, pardon all <em>his</em> sins, and bring <em>him</em> to everlasting joy; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
    contemporary: [
      'O most merciful Lord Jesus Christ our Savior, to do away our offenses you not only bore cruel stripes, and shameful insults, and mocking, and a painful crown of thorns, but were willing also to be fastened naked to the Cross like a thief: We pray you, by these your sufferings, to hear us on behalf of this your servant, who, through weakness of mind and body, cannot now plead for <em>himself</em>. We pray you, by the merits of your bitter Passion and Death, mercifully to regard <em>his</em> infirmity, pardon all <em>his</em> sins, and bring <em>him</em> to everlasting joy; for with the Father and the Holy Spirit you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: '07dc0155-7b42-55e3-b05e-5eb4f4f90779',
    section: 'Those in Need',
    title: 'For One Subject to Seizures',
    source: 'The Priest’s Prayer Book (1906), p. 139',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n156',
    paragraphs: [
      'O merciful Lord, look, we pray thee, with pity upon this thy servant, whose power oftentimes leaveth <em>him</em>, and whose understanding departeth from <em>him</em>; give thy holy Angels charge over <em>him</em> to preserve <em>him</em> from harm, and if it shall please thee to withdraw this grievous affliction from <em>him</em>, grant that, relieved by thy mercy, <em>he</em> may be ever mindful of thy love; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
    contemporary: [
      'O merciful Lord, look, we pray, with pity upon this your servant, whose power often leaves <em>him</em>, and whose understanding departs from <em>him</em>; give your holy Angels charge over <em>him</em> to preserve <em>him</em> from harm, and if it shall please you to withdraw this grievous affliction from <em>him</em>, grant that, relieved by your mercy, <em>he</em> may be ever mindful of your love; for with the Father and the Holy Spirit you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: '2f61593d-840b-5eef-8481-885e7c93091e',
    section: 'Those in Need',
    title: 'For Those in Hospital',
    source: 'The Priest’s Prayer Book (1906), p. 137',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n154',
    paragraphs: [
      'Almighty and merciful God, we beseech thee of thy great goodness to visit these thy servants who lie weary in this house, that as thou didst visit Tobit and Sara, Peter’s wife’s mother, and the Centurion’s servant, so these also, restored to their former health of mind and body, may give thanks unto thee in thy Church; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty and merciful God, we ask you of your great goodness to visit these your servants who lie weary in this house, that as you visited Tobit and Sarah, Peter’s wife’s mother, and the Centurion’s servant, so these also, restored to their former health of mind and body, may give thanks to you in your Church; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '1b3a64bb-8741-59ef-8f90-3a681f7d97d1',
    section: 'Those in Need',
    title: 'When Beginning to Recover',
    source: 'The Priest’s Prayer Book (1906), p. 142',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n159',
    paragraphs: [
      'O most mighty and merciful God, fulfil, we beseech thee, the work of healing which thou hast so graciously begun, and grant that thy servant may be restored whole to thy Church to show forth thy praise, and taking thy easy yoke and light burden upon <em>him</em>, may henceforth serve thee in reverence and godly fear all the days of <em>his</em> life; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O most mighty and merciful God, fulfill, we pray, the work of healing which you have so graciously begun, and grant that your servant may be restored whole to your Church to show forth your praise, and taking your easy yoke and light burden upon <em>him</em>, may henceforth serve you in reverence and godly fear all the days of <em>his</em> life; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'b6ec3781-23de-5c11-b34f-8bc4a6c893e1',
    section: 'Those in Need',
    title: 'For One Kept from Church',
    source: 'A Book of Offices and Prayers (1927), p. 183',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n196',
    paragraphs: [
      'O heavenly Father, we pray for a blessing upon thy servant, hindered by infirmity from going up to the house of prayer. Thine eyes are in every place. Thine ear is open unto every prayer that is offered in spirit and in truth. O be with thy servant in <em>his</em> home, and may <em>he</em> find thy presence ever near to <em>him</em>. Thou hast cut off from <em>him</em> the privilege of worshipping with <em>his</em> brethren in the congregation. Give <em>him</em> much joy and comfort in the prayer of the secret closet. And so bless and guide <em>him</em>, O merciful Father, that, when the poor, imperfect worship of this world is no more, <em>he</em> may join for ever in the glorious and perfect worship of the heavenly chorus; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O heavenly Father, we pray for a blessing upon your servant, hindered by infirmity from going up to the house of prayer. Your eyes are in every place. Your ear is open to every prayer that is offered in spirit and in truth. Be with your servant in <em>his</em> home, and may <em>he</em> find your presence ever near to <em>him</em>. You have cut off from <em>him</em> the privilege of worshiping with <em>his</em> brethren in the congregation. Give <em>him</em> much joy and comfort in the prayer of the secret chamber. And so bless and guide <em>him</em>, O merciful Father, that, when the poor, imperfect worship of this world is no more, <em>he</em> may join for ever in the glorious and perfect worship of the heavenly chorus; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'ff1849b6-7851-5ef0-828f-ec4dd5477146',
    section: 'Those in Need',
    title: 'For One Confined at Home',
    source: 'A Book of Offices and Prayers (1927), p. 183',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n196',
    paragraphs: [
      'O Lord God, who makest all things work together for good, thou hast been pleased to withdraw thy servant from many occupations and pleasures which others enjoy; Grant that <em>he</em> may the more find <em>his</em> happiness in peaceful rest and communion with thee, and fill <em>his</em> heart with sweet thoughts of the good things God hath prepared for them that love him, that others seeing <em>his</em> content and cheerfulness, may take note of <em>him</em> that <em>he</em> hath been with Jesus; and thus by <em>his</em> weakness, the Son of God shall be glorified. Be very near to <em>him</em>, O Lord, through this life and bring <em>him</em> at last to that land where there shall be no more pain; for the sake of Jesus Christ, <em>his</em> Saviour.',
    ],
    contemporary: [
      'O Lord God, you make all things work together for good, and you have been pleased to withdraw your servant from many occupations and pleasures which others enjoy: Grant that <em>he</em> may the more find <em>his</em> happiness in peaceful rest and communion with you, and fill <em>his</em> heart with sweet thoughts of the good things God has prepared for those who love him, that others seeing <em>his</em> content and cheerfulness may take note of <em>him</em> that <em>he</em> has been with Jesus; and thus by <em>his</em> weakness the Son of God shall be glorified. Be very near to <em>him</em>, O Lord, through this life, and bring <em>him</em> at last to that land where there shall be no more pain; for the sake of Jesus Christ, <em>his</em> Savior.',
    ],
  },
  {
    uuid: '3e526851-015b-5786-adac-627181b24883',
    section: 'Those in Need',
    title: 'In Time of Calamity',
    source: 'A Book of Offices (1917), p. 183',
    url: 'https://archive.org/details/bookofofficesser00epis/page/n192',
    paragraphs: [
      'Have mercy, O Lord, on all those who have suffered in our recent affliction; supply their outward need, and grant that the present distress may awaken many to energy and love, so that we all, glorifying thy holy name, may experience in our sorrows the blessedness of his help who bore our griefs; and when this life of sorrow shall be ended, may commit our souls, along with all those whom we have loved, to thy most holy keeping; through the same thy Son, Jesus Christ our Lord.',
    ],
    contemporary: [
      'Have mercy, O Lord, on all those who have suffered in our recent affliction; supply their outward need, and grant that the present distress may awaken many to energy and love, so that we all, glorifying your holy Name, may experience in our sorrows the blessedness of his help who bore our griefs; and when this life of sorrow shall be ended, may commit our souls, along with all those whom we have loved, to your most holy keeping; through your Son, Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'a95b26e2-a469-55f1-a295-3e5d513e4217',
    section: 'The Church',
    title: 'Before a Baptism',
    source: 'The Priest’s Prayer Book (1906), p. 36',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n53',
    paragraphs: [
      'O God, who art pleased to admit every age and sex to serve thy Divine Majesty; we beseech thee for <em>him</em> who is to be dedicated to thee in Holy Baptism, grant that the sign of the holy Cross of thine only-begotten Son may protect <em>him</em>, that <em>he</em> may be thine, may grow up unto thee, fear thee, love thee, always know thee for <em>his</em> Creator, and come, by thy guidance, through the holy laver of regeneration to the land of everlasting life. Grant this for the sake of Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God, you are pleased to admit every age and sex to serve your Divine Majesty: We pray for <em>him</em> who is to be dedicated to you in Holy Baptism; grant that the sign of the holy Cross of your only-begotten Son may protect <em>him</em>, that <em>he</em> may be yours, may grow up to you, fear you, love you, always know you as <em>his</em> Creator, and come, by your guidance, through the holy washing of regeneration to the land of everlasting life. Grant this for the sake of Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '90103d90-9da0-5a46-b414-5feb1683b5a5',
    section: 'The Church',
    title: 'For Those to Be Confirmed',
    source: 'The Priest’s Prayer Book (1906), p. 25',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n42',
    paragraphs: [
      'O God, the giver of heavenly might and increase, who by the power of thy Holy Spirit dost confirm the first efforts of feeble souls; grant, we beseech thee, through his anointing, cleansing of body and soul to thy servants, who come to Confirmation, that through it all pollution of their ghostly enemies may depart from them. Let there be no room in them for spiritual wickednesses, no failure of ghostly strength, no lurking place for secret sins, but, as they come unto thee in faith, confirm them by the operation of the Holy Ghost; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God, the giver of heavenly might and increase, by the power of your Holy Spirit you confirm the first efforts of feeble souls: Grant, we pray, through his anointing, cleansing of body and soul to your servants who come to Confirmation, that through it all pollution of their spiritual enemies may depart from them. Let there be no room in them for spiritual wickedness, no failure of spiritual strength, no lurking place for secret sins, but, as they come to you in faith, confirm them by the operation of the Holy Spirit; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'c64efd53-8b45-5787-b7ec-3483a0dc4b4c',
    section: 'The Nation',
    title: 'In Time of War',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n82',
    paragraphs: [
      'O almighty God, King of all kings, and Governor of all things, whose power no creature is able to resist, to whom it belongeth justly to punish sinners, and to be merciful to them that truly repent: Save and deliver us, we humbly beseech thee, from the hands of our enemies; abate their pride, assuage their malice, and confound their devices; that we, being armed with thy defence, may be preserved evermore from all perils, to glorify thee, who art the only giver of all victory; through the merits of thy only Son, Jesus Christ our Lord.',
    ],
    contemporary: [
      'O almighty God, King of all kings, and Governor of all things, whose power no creature is able to resist, to whom it belongs justly to punish sinners, and to be merciful to those who truly repent: Save and deliver us, we humbly pray, from the hands of our enemies; abate their pride, assuage their malice, and confound their devices; that we, being armed with your defense, may be preserved evermore from all perils, to glorify you, the only giver of all victory; through the merits of your only Son, Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'a4f9ee64-0afd-50d8-aea0-dce12f47a232',
    section: 'Social Order',
    title: 'For Merchants',
    source: 'The Primer (1553), p. 458',
    url: 'https://archive.org/details/twoliturgiesad1500chur/page/n483',
    paragraphs: [
      'Almighty God, maker and disposer of all things, which hast placed thy creatures necessary for the use of men in divers lands and sundry countries, yea, and that unto this end, that all kinds of men should be knit together in unity and love, seeing we have all need one of another’s help, one country of another country’s commodity, one realm of another realm’s gifts and fruits: We beseech thee to preserve and keep all such as travel either by land or sea, for the getting of things that be necessary for the wealth of the realms or countries where they dwell, and not to bring in vain trifles and unprofitable merchandise to the enticing and impoverishing the commonwealth. Give them, gracious Lord, safe passage both in their going and coming, that they having prosperous journeys may shew themselves thankful to thee, and beneficial to their neighbours, and so occupy their merchandise without fraud, guile, or deceit, that the commonwealth may prosper and flourish with the abundance of worldly things through their godly and righteous travails, unto the glory of thy name.',
    ],
    contemporary: [
      'Almighty God, maker and disposer of all things, you have placed your creatures necessary for human use in various lands and different countries, and that to this end, that all kinds of people should be knit together in unity and love, seeing we all have need of one another’s help, one country of another country’s goods, one realm of another realm’s gifts and fruits: We pray you to preserve and keep all those who travel either by land or sea to obtain things that are necessary for the welfare of the realms or countries where they dwell, and not to bring in vain trifles and unprofitable merchandise to the enticing and impoverishing of the commonwealth. Give them, gracious Lord, safe passage both in their going and coming, that they, having prosperous journeys, may show themselves thankful to you, and beneficial to their neighbors, and so deal in their merchandise without fraud, guile, or deceit, that the commonwealth may prosper and flourish with the abundance of worldly things through their godly and righteous labors, to the glory of your Name.',
    ],
  },
  {
    uuid: 'a46fcce4-410d-52b7-b06d-98c2a1e5a869',
    section: 'Social Order',
    title: 'For Harmony with Fellow Workers',
    source: 'The Priest’s Prayer Book (1906), p. 31',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n48',
    paragraphs: [
      'O God, who art love, grant to thy children who eat of thy bread to bear one another’s burdens in perfect goodwill, that thy peace which passeth all understanding may keep our hearts and minds in Christ Jesus our Lord; who liveth and reigneth with thee and the Holy Ghost, one God, world without end.',
    ],
    contemporary: [
      'O God, you are love: Grant to your children who eat of your bread to bear one another’s burdens in perfect goodwill, that your peace which passes all understanding may keep our hearts and minds in Christ Jesus our Lord; who lives and reigns with you and the Holy Spirit, one God, world without end.',
    ],
  },
  {
    uuid: 'a06e35b6-09e0-5d09-955a-bb019618657d',
    section: 'Social Order',
    title: 'For a Social Gathering',
    source: 'A Book of Offices (1917), p. 162',
    url: 'https://archive.org/details/bookofofficesser00epis/page/n171',
    paragraphs: [
      'O God, who makest manifest to us in thy servants the signs of thine own presence; Send forth upon us the Spirit of love; that by the coming together of our brethren and fellow-servants, thy bountiful grace may be increased in ourselves; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God, you manifest to us in your servants the signs of your presence: Send forth upon us the Spirit of love; that by the coming together of our brethren and fellow servants, your bountiful grace may be increased in us; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '64844bd7-e93d-532a-bf9d-82450c1004b5',
    section: 'Family and Personal Life',
    title: 'For a Couple Desiring Children',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n362',
    paragraphs: [
      'O merciful Lord, and heavenly Father, by whose gracious gift mankind is increased: We beseech thee, assist with thy blessing these two persons, that they may both be fruitful in procreation of children, and also live together so long in godly love and honesty, that they may see their children christianly and virtuously brought up, to thy praise and honour; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O merciful Lord and heavenly Father, by whose gracious gift mankind is increased: Assist with your blessing, we pray, these two persons, that they may both be fruitful in the procreation of children, and also live together so long in godly love and honesty, that they may see their children brought up in Christian faith and virtue, to your praise and honor; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '7b8b0f72-88de-5ebf-b458-818e6a05d554',
    section: 'Family and Personal Life',
    title: 'A Prayer When Childless',
    source:
      'John Frederick Starck, Daily Hand-Book, tr. Joseph Stump (1904), pp. 113–115',
    url: 'https://archive.org/details/johnfrederickst00star/page/n792',
    paragraphs: [
      'Lord, Lord, what wilt thou give me, seeing I go childless? O my God, I see how thou hast bestowed the blessing of wedlock upon others in abundant measure, but from me thou hast thus far withheld it. Lord, Lord, grant that I may resign myself to thy will, and bear my trial patiently. I know that thou art an almighty God, and that, if thou wilt, thou canst easily make me fruitful and give me children. I know also that thou art a gracious God, who lovest me and who hast never denied me thy favor.',
      'But if thou wilt not give me the joy of having children, grant that I may all the more rejoice in thee, love thee fervently, and find all my joy and delight in thee.',
      'Lord, bestow a child upon me, then will I thank thee for the gift all my life, and bring it up to thy praise and glory. Let me not be envious when I see other homes which thou hast filled with children, but let me show all the more love and mercy to poor and forsaken little ones, and clothe them, care for them, provide for them.',
      'And now let thy mercy, O Lord, be upon us, according as we hope in thee. Gladden me, comfort me, help me. Lord, I have poured out my heart before thee. I beseech thee, do as thou wilt, and as is best for me! Grant that I may possess my soul in patience, till thou sendest the help I crave.',
    ],
    contemporary: [
      'Lord, Lord, what will you give me, seeing I go childless? O my God, I see how you have bestowed the blessing of marriage upon others in abundant measure, but from me you have thus far withheld it. Lord, Lord, grant that I may resign myself to your will, and bear my trial patiently. I know that you are an almighty God, and that, if you will, you can easily make me fruitful and give me children. I know also that you are a gracious God, who loves me and who has never denied me your favor.',
      'But if you will not give me the joy of having children, grant that I may all the more rejoice in you, love you fervently, and find all my joy and delight in you.',
      'Lord, bestow a child upon me; then I will thank you for the gift all my life, and bring it up to your praise and glory. Let me not be envious when I see other homes which you have filled with children, but let me show all the more love and mercy to poor and forsaken little ones, and clothe them, care for them, provide for them.',
      'And now let your mercy, O Lord, be upon us, as we hope in you. Gladden me, comfort me, help me. Lord, I have poured out my heart before you. I pray you, do as you will, and as is best for me! Grant that I may possess my soul in patience, till you send the help I crave.',
    ],
  },
  {
    uuid: '792865ed-9e27-5bd4-8f3f-5fdb9b5bb88a',
    section: 'Family and Personal Life',
    title: 'For a Newborn Child',
    source: 'The Priest’s Prayer Book (1906), p. 139',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n156',
    paragraphs: [
      'O God, who didst send thine only-begotten Son into the world as a little child; mercifully look upon this infant, and protect <em>him</em> with thy heavenly grace; vouchsafe unto <em>him</em> soundness of body and mind, and grant that <em>he</em>, increasing in wisdom and stature, may evermore find favour with thee; through the same Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God, you sent your only-begotten Son into the world as a little child: Mercifully look upon this infant, and protect <em>him</em> with your heavenly grace; grant <em>him</em> soundness of body and mind, and grant that <em>he</em>, increasing in wisdom and stature, may evermore find favor with you; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '337217fd-0222-548f-b851-2e4c574f4fac',
    section: 'Family and Personal Life',
    title: 'For My Father and Mother',
    source: 'Christian Prayers and Meditations (1578), p. 483',
    url: 'https://archive.org/details/privateprayerspu00churuoft/page/n514',
    paragraphs: [
      'Lord God, whose will it is, that next thyself we should yield most honour to our fathers and mothers: forasmuch as, among the duties of natural love, it is not the least to sue unto thy goodness for the welfare of our parents; I beseech thee, preserve my father and mother, with all their household, first, in the love of thy religion, and next, in safety from all incumbrance and grief both of body and mind.',
      'And unto me grant, that they may not have any trouble by my means: and finally, that I may enjoy the favour of them, and they the favour of thee, which art the sovereign Father of all.',
    ],
    contemporary: [
      'Lord God, it is your will that next to yourself we should give most honor to our fathers and mothers, and among the duties of natural love it is not the least to appeal to your goodness for the welfare of our parents: I pray you, preserve my father and mother, with all their household, first, in the love of your religion, and next, in safety from all hindrance and grief both of body and mind.',
      'And grant to me that they may not have any trouble because of me; and finally, that I may enjoy their favor, and they your favor, who are the sovereign Father of all.',
    ],
  },
  {
    uuid: '91267f5a-91fe-5e98-b5d7-7d435f4cc446',
    section: 'Family and Personal Life',
    title: 'For Friends',
    source: 'The Priest’s Prayer Book (1906), p. 28',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n45',
    paragraphs: [
      'O God, who hast poured the gift of charity into the hearts of thy faithful people through the grace of the Holy Spirit; grant unto thy servants, for whom we entreat thy mercy, health of soul and body, that they may love thee with all their strength, and with all their love accomplish thy will; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God, you have poured the gift of charity into the hearts of your faithful people through the grace of the Holy Spirit: Grant to your servants, for whom we entreat your mercy, health of soul and body, that they may love you with all their strength, and with all their love accomplish your will; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'f0f4b0dc-91cb-53b6-8522-da045d32ea52',
    section: 'Family and Personal Life (Throughout the Day)',
    title: 'On Returning Home',
    source: 'Christian Prayers and Meditations (1578), p. 443',
    url: 'https://archive.org/details/privateprayerspu00churuoft/page/n474',
    paragraphs: [
      'O how excellent and joyful shall our returning home be into the everlasting quiet and blessed house of heaven, where there is no trouble nor incumbrance at all. All the mirth and gladness of this world is but a shadow, in comparison of the pleasures that are there. Nothing, O Lord, is liker to thy holy nature, than the mind that is settled in quietness. Thou hast called us into that quietness and peace of thine, from out of the turmoils of this world, as it were, from out of storms into a haven: which is such a peace, as the world cannot give, and as passeth all capacity of man.',
      'Houses are builded for us to repair into, from the annoyance of the weather, from the cruelty of beasts, and from the waves and turmoils of this troublous world.',
      'Grant now, O most merciful Father, that, through thy singular goodness, our bodies may so resort into them from our outward doings, as our minds may yield themselves obedient unto thee without striving: and that they may the better and more quietly exalt themselves into that sovereign rest of thine above. Grant, that nothing may disturb and disquiet them here beneath: but that all things may be quiet and calm through that peace of thine. The peace of Christ be to this house, and to all that dwell therein.',
    ],
    contemporary: [
      'O how excellent and joyful shall our returning home be into the everlasting quiet and blessed house of heaven, where there is no trouble nor hindrance at all. All the mirth and gladness of this world is but a shadow in comparison with the pleasures that are there. Nothing, O Lord, is more like your holy nature than the mind that is settled in quietness. You have called us into that quietness and peace of yours, from out of the turmoils of this world, as it were, from out of storms into a haven; which is such a peace as the world cannot give, and which passes all human capacity.',
      'Houses are built for us to resort to, from the annoyance of the weather, from the cruelty of beasts, and from the waves and turmoils of this troubled world.',
      'Grant now, O most merciful Father, that, through your singular goodness, our bodies may so resort to them from our outward doings, that our minds may yield themselves obedient to you without striving; and that they may the better and more quietly raise themselves into that sovereign rest of yours above. Grant that nothing may disturb and disquiet them here beneath, but that all things may be quiet and calm through that peace of yours. The peace of Christ be to this house, and to all who dwell in it.',
    ],
  },
  {
    uuid: 'e359b307-4559-5387-bd97-92b80a28b2a8',
    section: 'Family and Personal Life (Throughout the Day)',
    title: 'At the Setting of the Sun',
    source: 'Christian Prayers and Meditations (1578), p. 444',
    url: 'https://archive.org/details/privateprayerspu00churuoft/page/n475',
    paragraphs: [
      'Wretched are they, O Lord, to whom thy day-sun goeth down, I mean that sun of thine, which never setteth to thy saints, but is always at the noon-point with them, ever bright, and ever shining. A droopy night ever deepeth the minds of them, even at high noontide, which depart from thee. But unto them, that are conversant with thee, it is continually clear day-light. This day-sun, that shineth in the sky, goeth and cometh by turns: but thou (if we love thee indeed) dost never go away from us. O that thou wouldest remove away this impediment of sin from us, that it might always be day-light in our hearts!',
    ],
    contemporary: [
      'Wretched are they, O Lord, for whom your sun goes down, I mean that sun of yours which never sets for your saints, but is always at noon with them, ever bright, and ever shining. A drooping night ever deepens in the minds of those, even at high noon, who depart from you. But for those who walk with you, it is continually clear daylight. This sun that shines in the sky goes and comes by turns; but you (if we love you indeed) never go away from us. O that you would take away this impediment of sin from us, that it might always be daylight in our hearts!',
    ],
  },
  {
    uuid: '1b76bae7-ea13-521e-ae74-282e8eba8ea4',
    section: 'Personal Devotion',
    title: 'For a Sufficient Living',
    source: 'The Primer (1553), p. 473',
    url: 'https://archive.org/details/twoliturgiesad1500chur/page/n498',
    paragraphs: [
      'Although I doubt not of thy fatherly provision for this my poor and needy life, yet forasmuch as thou hast both commanded and taught me by thy dear Son to pray unto thee for things necessary for this my life, I am bold at this present to come unto thy divine majesty, most humbly beseeching thee, that as thou hast given me life, so thou wilt give me meat and drink to sustain the same: again, as thou hast given me a body, so thou wilt give me clothes to cover it, that I having sufficient for my living, may the more freely and with the quieter mind apply myself unto thy service and honour.',
    ],
    contemporary: [
      'Although I do not doubt your fatherly provision for this my poor and needy life, yet because you have both commanded and taught me by your dear Son to pray to you for things necessary for this my life, I am bold at this present time to come to your Divine Majesty, most humbly asking you that, as you have given me life, so you will give me food and drink to sustain it; and again, as you have given me a body, so you will give me clothes to cover it, that I, having sufficient for my living, may the more freely and with the quieter mind apply myself to your service and honor.',
    ],
  },
  {
    uuid: '983307dd-e8bd-577f-a5cc-b8efc917db1f',
    section: 'Personal Devotion',
    title: 'In Prosperity',
    source: 'The Primer (1553), p. 479',
    url: 'https://archive.org/details/twoliturgiesad1500chur/page/n504',
    paragraphs: [
      'Most merciful Father, which hast of thy gracious mercy, without my deserving, endued me abundantly with many gracious gifts, both spiritually and bodily, and hast hitherto preserved me from innumerable perils and dangers, both of soul and body, and hast at this present bestowed upon me bodily health, wealth, and abundance of worldly substance, I most heartily thank thee: beseeching thee most humbly, so to illuminate my mind that I may in all things be thankful unto thee for thy great benefits, and also during my life may freely bestow thy gracious gifts, to the glorifying of thy holy name, the advancement of thy honour, and profit of my neighbour. Grant this, most merciful Father, for thy Son Jesus Christ’s sake, our only Saviour and Mediator.',
    ],
    contemporary: [
      'Most merciful Father, of your gracious mercy, without my deserving, you have endued me abundantly with many gracious gifts, both spiritual and bodily, and have until now preserved me from innumerable perils and dangers, both of soul and body, and have at this present time bestowed upon me bodily health, wealth, and abundance of worldly substance: I most heartily thank you, asking you most humbly so to illuminate my mind that I may in all things be thankful to you for your great benefits, and also during my life may freely bestow your gracious gifts, to the glorifying of your holy Name, the advancement of your honor, and the profit of my neighbor. Grant this, most merciful Father, for your Son Jesus Christ’s sake, our only Savior and Mediator.',
    ],
  },
  {
    uuid: '029ab969-35bf-5e6b-a339-edfa5b9df8e4',
    section: 'Personal Devotion',
    title: 'In Adversity',
    source: 'The Primer (1559), p. 106',
    url: 'https://archive.org/details/privateprayerspu00churuoft/page/n137',
    paragraphs: [
      'O Lord God, without whose will and pleasure a sparrow doth not fall upon the ground: seeing it is thy will and permission, that I should be in this misery and adversity; seeing also, that thou dost punish me with adversity, not to destroy me and cast me away, but to call me to repentance, and to save me, (for whom thou lovest, him doth thou chastise;) furthermore, seeing affliction and adversity worketh patience, and whosoever patiently beareth tribulation, is made like unto our Saviour Christ, our head; finally, seeing that in all tribulation and adversity I am in assurance of comfort at thy gracious hand, for thou hast commanded me to call upon thee in the time of tribulation, and hast promised to hear and succour me: grant me therefore, O almighty God, and merciful Father, in all trouble and adversity to be quiet, without impatience and murmuring, without discouraging and desperation, to praise and magnify thee, to put my whole trust and confidence in thee; for thou never forsakest them that trust in thee, but workest all for the best to them that love thee, and seek the glory of thy holy name. To thee be glory for ever and ever.',
    ],
    contemporary: [
      'O Lord God, without whose will and pleasure a sparrow does not fall to the ground: seeing it is your will and permission that I should be in this misery and adversity; seeing also that you punish me with adversity, not to destroy me and cast me away, but to call me to repentance, and to save me (for whom you love, you chasten); furthermore, seeing that affliction and adversity work patience, and whoever patiently bears tribulation is made like our Savior Christ, our head; finally, seeing that in all tribulation and adversity I am assured of comfort at your gracious hand, for you have commanded me to call upon you in the time of tribulation, and have promised to hear and help me: Grant me therefore, O almighty God and merciful Father, in all trouble and adversity to be quiet, without impatience and murmuring, without discouragement and desperation, to praise and magnify you, to put my whole trust and confidence in you; for you never forsake those who trust in you, but work all for the best for those who love you, and seek the glory of your holy Name. To you be glory for ever and ever.',
    ],
  },
  {
    uuid: 'ecd97017-7471-5046-8bb0-c70fb9d08860',
    section: 'Personal Devotion',
    title: 'Against Despair',
    source: 'The Priest’s Prayer Book (1906), p. 130',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n147',
    paragraphs: [
      'Many a one there be that say of my soul, There is no help for him in his God: but thou, O Lord, art my defender, thou art my worship, and the lifter up of my head. Depart not from me in the time of my need, but defend thou me until this tyranny be overpast; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Many there are who say of my soul, “There is no help for him in his God”; but you, O Lord, are my defender, you are my glory, and the one who lifts up my head. Do not depart from me in the time of my need, but defend me until this tyranny is past; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '55170851-fb74-5629-9ed1-db115803d7af',
    section: 'Personal Devotion',
    title: 'Against Sins of the Tongue',
    source: 'The Priest’s Prayer Book (1906), p. 132',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n149',
    paragraphs: [
      'We beseech thee, O Lord Jesu, by those sacred words which in thy last agony thou didst utter upon the Cross, that thou wouldest keep our tongues from evil, and our lips that they speak no guile, that as thy holy Angels ever sing thy praises in heaven, so with our tongues may we at all times glorify thee on earth; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
    contemporary: [
      'We pray you, O Lord Jesus, by those sacred words which in your last agony you uttered upon the Cross, to keep our tongues from evil, and our lips from speaking deceit, that as your holy Angels ever sing your praises in heaven, so with our tongues we may at all times glorify you on earth; for with the Father and the Holy Spirit you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: '07880d48-ddae-58c3-a8a0-230dfc60b333',
    section: 'Personal Devotion',
    title: 'Against Evil Thoughts',
    source: 'The Priest’s Prayer Book (1906), p. 132',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n149',
    paragraphs: [
      'O most merciful and gracious Lord God, we beseech thee to hear our prayers and to deliver our hearts from the temptation of evil thoughts, that by thy goodness we may become a fitting habitation for thy Holy Spirit; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O most merciful and gracious Lord God, we pray you to hear our prayers and to deliver our hearts from the temptation of evil thoughts, that by your goodness we may become a fitting habitation for your Holy Spirit; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'd8b57e65-471a-57fd-a44f-7c94848b56ee',
    section: 'Personal Devotion',
    title: 'Against Perplexing Thoughts',
    source: 'Samuel Johnson, Prayers and Meditations, p. 151',
    url: 'https://archive.org/details/prayersmeditatio01john/page/n170',
    paragraphs: [
      'O Lord, my Maker, and Protector, who hast graciously sent me into this world to work out my salvation, enable me to drive from me all such unquiet and perplexing thoughts as may mislead or hinder me in the practice of those duties which thou hast required. When I behold the works of thy hands, and consider the course of thy providence, give me grace always to remember that thy thoughts are not my thoughts, nor thy ways my ways. And while it shall please thee to continue me in this world, where much is to be done, and little to be known, teach me, by thy Holy Spirit, to withdraw my mind from unprofitable and dangerous inquiries, from difficulties vainly curious, and doubts impossible to be solved. Let me rejoice in the light which thou hast imparted, let me serve thee with active zeal and humble confidence, and wait with patient expectation for the time in which the soul which thou receivest shall be satisfied with knowledge. Grant this, O Lord, for Jesus Christ’s sake.',
    ],
    contemporary: [
      'O Lord, my Maker and Protector, you have graciously sent me into this world to work out my salvation: Enable me to drive from me all such unquiet and perplexing thoughts as may mislead or hinder me in the practice of those duties which you have required. When I behold the works of your hands, and consider the course of your providence, give me grace always to remember that your thoughts are not my thoughts, nor your ways my ways. And while it shall please you to continue me in this world, where much is to be done, and little to be known, teach me, by your Holy Spirit, to withdraw my mind from unprofitable and dangerous inquiries, from difficulties vainly curious, and doubts impossible to be solved. Let me rejoice in the light which you have imparted, let me serve you with active zeal and humble confidence, and wait with patient expectation for the time in which the soul which you receive shall be satisfied with knowledge. Grant this, O Lord, for Jesus Christ’s sake.',
    ],
  },
  {
    uuid: 'e84347d2-9850-5a33-80f5-6bff20d9a735',
    section: 'Personal Devotion',
    title: 'For Moral Courage',
    source: 'A Book of Offices and Prayers (1927), p. 106',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n119',
    paragraphs: [
      'Heavenly Father, thou knowest the weakness and cowardliness of my heart. Thou knowest how much I care for the opinion of men. Help me, I beseech thee, to care more for what will please thee. Make me strong and courageous that I may never be afraid to do my duty. Give me grace and courage to speak when and as I should. Let me never shrink from my duty through the fear of man. Let the love of Jesus fill my heart, that in his strength I may be strong. Give me the constant guidance and assistance of thy Holy Spirit. I ask all in the name and for the sake of thy dear Son, Jesus Christ.',
    ],
    contemporary: [
      'Heavenly Father, you know the weakness and cowardliness of my heart. You know how much I care for the opinion of others. Help me, I pray, to care more for what will please you. Make me strong and courageous, that I may never be afraid to do my duty. Give me grace and courage to speak when and as I should. Let me never shrink from my duty through the fear of man. Let the love of Jesus fill my heart, that in his strength I may be strong. Give me the constant guidance and assistance of your Holy Spirit. I ask all in the Name and for the sake of your dear Son, Jesus Christ.',
    ],
  },
  {
    uuid: '1fd4dde0-0b57-54e4-8708-5018b0ed1d4a',
    section: 'Death, the Departed, and the Communion of Saints',
    title: 'For the Dying',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n376',
    paragraphs: [
      'O almighty God, with whom do live the spirits of just men made perfect, after they are delivered from their earthly prisons: We humbly commend the soul of this thy servant, our dear <em>brother</em>, into thy hands, as into the hands of a faithful Creator, and most merciful Saviour; most humbly beseeching thee that it may be precious in thy sight. Wash it, we pray thee, in the blood of that immaculate Lamb, that was slain to take away the sins of the world; that whatsoever defilements it may have contracted in the midst of this miserable and naughty world, through the lusts of the flesh or the wiles of Satan, being purged and done away, it may be presented pure and without spot before thee. And teach us who survive, in this and other like daily spectacles of mortality, to see how frail and uncertain our own condition is; and so to number our days, that we may seriously apply our hearts to that holy and heavenly wisdom, whilst we live here, which may in the end bring us to life everlasting, through the merits of Jesus Christ, thine only Son our Lord.',
    ],
    contemporary: [
      'O almighty God, with whom do live the spirits of the just made perfect, after they are delivered from their earthly prisons: We humbly commend the soul of this your servant, our dear <em>brother</em>, into your hands, as into the hands of a faithful Creator, and most merciful Savior; most humbly praying that it may be precious in your sight. Wash it, we pray, in the blood of that immaculate Lamb, who was slain to take away the sins of the world; that whatever defilements it may have contracted in the midst of this miserable and wicked world, through the lusts of the flesh or the wiles of Satan, being purged and done away, it may be presented pure and without spot before you. And teach us who survive, in this and other like daily spectacles of mortality, to see how frail and uncertain our own condition is; and so to number our days, that we may seriously apply our hearts to that holy and heavenly wisdom, while we live here, which may in the end bring us to life everlasting; through the merits of Jesus Christ, your only Son our Lord.',
    ],
  },
  {
    uuid: '9b713f9a-b23c-5c85-a754-7377b023e432',
    section: 'Death, the Departed, and the Communion of Saints',
    title: 'For a Dying Child',
    source: 'A Book of Offices and Prayers (1927), p. 187',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n200',
    paragraphs: [
      'O Lord Jesus Christ, who didst take little children in thine arms and bless them; Bless, we beseech thee, this child; take <em>him</em> into the arms of thine everlasting mercy. Keep <em>him</em> from all evil, and bring <em>him</em> into the company of those who ever behold the face of thy Father which is in heaven, with whom, and the Holy Spirit thou livest and reignest ever, one God, world without end.',
    ],
    contemporary: [
      'O Lord Jesus Christ, you took little children into your arms and blessed them: Bless, we pray, this child; take <em>him</em> into the arms of your everlasting mercy. Keep <em>him</em> from all evil, and bring <em>him</em> into the company of those who ever behold the face of your Father in heaven; for with him and the Holy Spirit you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: 'fe25a7be-aa6e-5f09-9cdd-17e723209c35',
    section: 'Death, the Departed, and the Communion of Saints',
    title: 'On the Death of a Child',
    source: 'The Priest’s Prayer Book (1906), p. 148',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n165',
    paragraphs: [
      'O Lord Jesu Christ, who takest the righteous away from the evil to come, and hast been pleased to call a child from this family unto thyself; comfort, we beseech thee, the hearts of <em>his</em> parents; and as thou gavest thy beloved disciple to console thy blessed Mother when she stood by thy Cross, so now grant that these mourners may be consoled by the ministry of thy holy Word; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
    contemporary: [
      'O Lord Jesus Christ, you take the righteous away from the evil to come, and have been pleased to call a child from this family to yourself: Comfort, we pray, the hearts of <em>his</em> parents; and as you gave your beloved disciple to console your blessed Mother when she stood by your Cross, so now grant that these mourners may be consoled by the ministry of your holy Word; for with the Father and the Holy Spirit you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: '9809092b-c95d-5d2e-99f9-cfd8a17c39f9',
    section: 'Thanksgivings',
    title: 'For the Recovery of Sight',
    source: 'Samuel Johnson, Prayers and Meditations, p. 20',
    url: 'https://archive.org/details/prayersmeditatio01john/page/n39',
    paragraphs: [
      'Almighty God, who hast restored light to my eye, and enabled me to pursue again the studies which thou hast set before me; teach me, by the diminution of my sight, to remember that whatever I possess is thy gift, and by its recovery, to hope for thy mercy: and, O Lord, take not thy Holy Spirit from me; but grant that I may use thy bounties according to thy will, through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty God, you have restored light to my eye, and enabled me to pursue again the studies which you have set before me: Teach me, by the diminution of my sight, to remember that whatever I possess is your gift, and by its recovery, to hope for your mercy; and, O Lord, do not take your Holy Spirit from me; but grant that I may use your bounties according to your will; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '6a601d15-c466-5561-acfe-161332eb0ed0',
    section: 'The Church',
    title: 'In the Ember Weeks',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n83',
    paragraphs: [
      'Almighty God, our heavenly Father, who hast purchased to thyself an universal Church by the precious blood of thy dear Son: Mercifully look upon the same, and at this time so guide and govern the minds of thy servants the Bishops and Pastors of thy flock, that they may lay hands suddenly on no man, but faithfully and wisely make choice of fit persons to serve in the sacred Ministry of thy Church. And to those which shall be ordained to any holy function give thy grace and heavenly benediction; that both by their life and doctrine they may set forth thy glory, and set forward the salvation of all men; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty God, our heavenly Father, you have purchased for yourself a universal Church by the precious blood of your dear Son: Mercifully look upon it, and at this time so guide and govern the minds of your servants the Bishops and Pastors of your flock, that they may lay hands suddenly on no one, but faithfully and wisely make choice of fit persons to serve in the sacred Ministry of your Church. And to those who shall be ordained to any holy function give your grace and heavenly benediction; that both by their life and doctrine they may show forth your glory, and set forward the salvation of all people; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'd4af6647-8fc3-59f0-94f5-c519ad89de1c',
    section: 'The Church',
    title: 'For Those Newly Admitted to the Church',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n187',
    paragraphs: [
      "Almighty God, who shewest to them that be in error the light of thy truth, to the intent that they may return into the way of righteousness: Grant unto all them that are admitted into the fellowship of Christ's religion, that they may eschew those things that are contrary to their profession, and follow all such things as are agreeable to the same; through our Lord Jesus Christ.",
    ],
    contemporary: [
      'Almighty God, you show those in error the light of your truth, so that they may return to the way of righteousness: Grant to all who are admitted into the fellowship of Christ’s religion, that they may avoid those things that are contrary to their profession, and follow all such things as are agreeable to it; through our Lord Jesus Christ.',
    ],
  },
  {
    uuid: 'ee27f45f-8bf2-50e2-83c4-ad366c7f8f76',
    section: 'The Nation',
    title: 'For Those Who Serve in the Navy',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n606',
    paragraphs: [
      'O eternal Lord God, who alone spreadest out the heavens, and rulest the raging of the sea; who hast compassed the waters with bounds until day and night come to an end: Be pleased to receive into thy Almighty and most gracious protection the persons of us thy servants, and the Fleet in which we serve. Preserve us from the dangers of the sea, and from the violence of the enemy; that we may be a safeguard unto our country, and a security for such as pass on the seas upon their lawful occasions; that the inhabitants of our land may in peace and quietness serve thee our God; and that we may return in safety to enjoy the blessings of the land, with the fruits of our labours; and with a thankful remembrance of thy mercies to praise and glorify thy holy Name; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O eternal Lord God, you alone spread out the heavens, and rule the raging of the sea; you have compassed the waters with bounds until day and night come to an end: Be pleased to receive into your Almighty and most gracious protection the persons of us your servants, and the Fleet in which we serve. Preserve us from the dangers of the sea, and from the violence of the enemy; that we may be a safeguard to our country, and a security for those who pass on the seas upon their lawful occasions; that the inhabitants of our land may in peace and quietness serve you our God; and that we may return in safety to enjoy the blessings of the land, with the fruits of our labors; and with a thankful remembrance of your mercies to praise and glorify your holy Name; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '8e8f4d8d-ee36-5814-a97b-1a28177f33e3',
    section: 'The Nation',
    title: 'Before a Battle',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n608',
    paragraphs: [
      'O most powerful and glorious Lord God, the Lord of hosts, that rulest and commandest all things: Thou sittest in the throne judging right, and therefore we make our address to thy Divine Majesty in this our necessity, that thou wouldest take the cause into thine own hand, and judge between us and our enemies. Stir up thy strength, O Lord, and come and help us; for thou givest not alway the battle to the strong, but canst save by many or by few. O let not our sins now cry against us for vengeance; but hear us thy poor servants begging mercy, and imploring thy help, and that thou wouldest be a defence unto us against the face of the enemy. Make it appear that thou art our Saviour and mighty Deliverer; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O most powerful and glorious Lord God, the Lord of hosts, you rule and command all things: You sit on your throne giving righteous judgment, and therefore we make our address to your Divine Majesty in this our necessity, that you would take the cause into your own hand, and judge between us and our enemies. Stir up your strength, O Lord, and come and help us; for you do not always give the battle to the strong, but can save by many or by few. Let not our sins now cry against us for vengeance; but hear us your poor servants begging mercy, and imploring your help, and that you would be a defense for us against the face of the enemy. Make it appear that you are our Savior and mighty Deliverer; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'bcdfe09e-fd28-5f32-b50b-ab4c9ce02b43',
    section: 'Those in Need',
    title: 'For One Troubled in Mind or in Conscience',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n377',
    paragraphs: [
      'O blessed Lord, the Father of mercies, and the God of all comforts: We beseech thee, look down in pity and compassion upon this thy afflicted servant. Thou writest bitter things against <em>him</em>, and makest <em>him</em> to possess <em>his</em> former iniquities; thy wrath lieth hard upon <em>him</em>, and <em>his</em> soul is full of trouble: But, O merciful God, who hast written thy holy Word for our learning, that we, through patience and comfort of thy holy Scriptures, might have hope; give <em>him</em> a right understanding of <em>himself</em>, and of thy threats and promises; that <em>he</em> may neither cast away <em>his</em> confidence in thee, nor place it any where but in thee. Give <em>him</em> strength against all <em>his</em> temptations, and heal all <em>his</em> distempers. Break not the bruised reed, nor quench the smoking flax. Shut not up thy tender mercies in displeasure; but make <em>him</em> to hear of joy and gladness, that the bones which thou hast broken may rejoice. Deliver <em>him</em> from fear of the enemy, and lift up the light of thy countenance upon <em>him</em>, and give <em>him</em> peace, through the merits and mediation of Jesus Christ our Lord.',
    ],
    contemporary: [
      'O blessed Lord, the Father of mercies, and the God of all comfort: We pray you, look down in pity and compassion upon this your afflicted servant. You write bitter things against <em>him</em>, and make <em>him</em> to possess <em>his</em> former iniquities; your wrath lies hard upon <em>him</em>, and <em>his</em> soul is full of trouble. But, O merciful God, you have written your holy Word for our learning, that we, through patience and the comfort of your holy Scriptures, might have hope: Give <em>him</em> a right understanding of <em>himself</em>, and of your threats and promises; that <em>he</em> may neither cast away <em>his</em> confidence in you, nor place it anywhere but in you. Give <em>him</em> strength against all <em>his</em> temptations, and heal all <em>his</em> disorders. Do not break the bruised reed, nor quench the smoldering wick. Do not shut up your tender mercies in displeasure; but make <em>him</em> to hear of joy and gladness, that the bones which you have broken may rejoice. Deliver <em>him</em> from fear of the enemy, and lift up the light of your countenance upon <em>him</em>, and give <em>him</em> peace; through the merits and mediation of Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'ea2003c6-c27c-5b32-831d-99ecf218031a',
    section: 'Those in Need',
    title: 'For Those Who Confess Their Sins',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n400',
    paragraphs: [
      'O Lord, we beseech thee, mercifully hear our prayers, and spare all those who confess their sins unto thee; that they, whose consciences by sin are accused, by thy merciful pardon may be absolved; through Christ our Lord.',
    ],
    contemporary: [
      'O Lord, mercifully hear our prayers, and spare all those who confess their sins to you; that they, whose consciences are accused by sin, may by your merciful pardon be absolved; through Christ our Lord.',
    ],
  },
  {
    uuid: '65fab939-a2d0-57f6-9216-9d801f882025',
    section: 'Those in Need',
    title: 'A Blessing for the Sick',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n374',
    paragraphs: [
      'The Almighty Lord, who is a most strong tower to all them that put their trust in him, to whom all things in heaven, in earth, and under the earth, do bow and obey, be now and evermore thy defence; and make thee know and feel, that there is none other Name under heaven given to man, in whom, and through whom, thou mayest receive health and salvation, but only the Name of our Lord Jesus Christ.',
    ],
    contemporary: [
      'The Almighty Lord, who is a most strong tower to all those who put their trust in him, to whom all things in heaven, on earth, and under the earth, bow and obey, be now and evermore your defense; and make you know and feel that there is no other Name under heaven given to man, in whom, and through whom, you may receive health and salvation, but only the Name of our Lord Jesus Christ.',
    ],
  },
  {
    uuid: '0c748ca5-34d9-5cfb-86e5-726d7640dcb0',
    section: 'Personal Devotion',
    title: 'A Prayer of the Penitent',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n400',
    paragraphs: [
      'O most mighty God, and merciful Father, who hast compassion upon all men, and hatest nothing that thou hast made; who wouldest not the death of a sinner, but that he should rather turn from his sin, and be saved: Mercifully forgive us our trespasses; receive and comfort us, who are grieved and wearied with the burden of our sins. Thy property is always to have mercy; to thee only it appertaineth to forgive sins. Spare us therefore, good Lord, spare thy people, whom thou hast redeemed; enter not into judgement with thy servants, who are vile earth, and miserable sinners; but so turn thine anger from us, who meekly acknowledge our vileness, and truly repent us of our faults, and so make haste to help us in this world, that we may ever live with thee in the world to come; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O most mighty God and merciful Father, you have compassion on all people, and hate nothing you have made; you desire not the death of sinners, but rather that they should turn from their sin, and be saved: Mercifully forgive us our trespasses; receive and comfort us, who are grieved and wearied with the burden of our sins. Your property is always to have mercy; to you only it belongs to forgive sins. Spare us therefore, good Lord, spare your people, whom you have redeemed; enter not into judgment with your servants, who are vile earth, and miserable sinners; but so turn your anger from us, who humbly acknowledge our vileness, and truly repent of our faults, and so make haste to help us in this world, that we may ever live with you in the world to come; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'f08d193d-89bd-575f-8689-6b0453413430',
    section: 'Personal Devotion',
    title: 'For Release from Sin',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n84',
    paragraphs: [
      'O God, whose nature and property is ever to have mercy and to forgive, receive our humble petitions; and though we be tied and bound with the chain of our sins, yet let the pitifulness of thy great mercy loose us; for the honour of Jesus Christ, our Mediator and Advocate.',
    ],
    contemporary: [
      'O God, whose nature and property is ever to have mercy and to forgive, receive our humble petitions; and though we are tied and bound with the chain of our sins, yet let the compassion of your great mercy loose us; for the honor of Jesus Christ, our Mediator and Advocate.',
    ],
  },
  {
    uuid: 'cad9add5-a6aa-5078-9750-4cd98e687cb7',
    section: 'Personal Devotion',
    title: 'In All Our Troubles',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n80',
    paragraphs: [
      'We humbly beseech thee, O Father, mercifully to look upon our infirmities; and for the glory of thy Name turn from us all those evils that we most righteously have deserved; and grant that in all our troubles we may put our whole trust and confidence in thy mercy, and evermore serve thee in holiness and pureness of living, to thy honour and glory; through our only Mediator and Advocate, Jesus Christ our Lord.',
    ],
    contemporary: [
      'We humbly pray you, O Father, mercifully to look upon our infirmities; and for the glory of your Name turn from us all those evils that we most righteously have deserved; and grant that in all our troubles we may put our whole trust and confidence in your mercy, and evermore serve you in holiness and purity of life, to your honor and glory; through our only Mediator and Advocate, Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '6f206535-0f4c-5ec0-b919-db595e4d77c8',
    section: 'Personal Devotion',
    title: 'In Danger and Necessity',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n114',
    paragraphs: [
      'Almighty and everlasting God, mercifully look upon our infirmities, and in all our dangers and necessities stretch forth thy right hand to help and defend us; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty and everlasting God, mercifully look upon our infirmities, and in all our dangers and necessities stretch forth your right hand to help and defend us; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'ed879b05-1325-583b-8e72-03a0dd44aff0',
    section: 'Personal Devotion',
    title: 'Against Trust in Ourselves',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n124',
    paragraphs: [
      'O Lord God, who seest that we put not our trust in any thing that we do: Mercifully grant that by thy power we may be defended against all adversity; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Lord God, you see that we do not put our trust in anything that we do: Mercifully grant that by your power we may be defended against all adversity; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'c7ac927d-3dc4-5d81-a1f1-6cbfe79d8061',
    section: 'Personal Devotion',
    title: 'Against Doubt',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n253',
    paragraphs: [
      "Almighty and everliving God, who for the more confirmation of the faith didst suffer thy holy Apostle Thomas to be doubtful in thy Son's resurrection: Grant us so perfectly, and without all doubt, to believe in thy Son Jesus Christ, that our faith in thy sight may never be reproved. Hear us, O Lord, through the same Jesus Christ, to whom, with thee and the Holy Ghost, be all honour and glory, now and for evermore.",
    ],
    contemporary: [
      'Almighty and everliving God, for the greater confirmation of the faith you allowed your holy Apostle Thomas to doubt your Son’s resurrection: Grant us so perfectly, and without any doubt, to believe in your Son Jesus Christ, that our faith may never be found wanting in your sight. Hear us, O Lord, through Jesus Christ, to whom, with you and the Holy Spirit, be all honor and glory, now and for evermore.',
    ],
  },
  {
    uuid: 'f7aba3db-8937-5cdb-bdb0-7499da97a02f',
    section: 'Personal Devotion',
    title: 'When Suffering for the Truth',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n99',
    paragraphs: [
      'Grant, O Lord, that in all our sufferings here upon earth, for the testimony of thy truth, we may stedfastly look up to heaven, and by faith behold the glory that shall be revealed; and, being filled with the Holy Ghost, may learn to love and bless our persecutors, by the example of thy first Martyr Saint Stephen, who prayed for his murderers to thee, O blessed Jesus, who standest at the right hand of God to succour all those that suffer for thee, our only Mediator and Advocate.',
    ],
    contemporary: [
      'Grant, O Lord, that in all our sufferings here upon earth, for the testimony of your truth, we may steadfastly look up to heaven, and by faith behold the glory that shall be revealed; and, being filled with the Holy Spirit, may learn to love and bless our persecutors, by the example of your first Martyr Saint Stephen, who prayed for his murderers to you, O blessed Jesus, who stand at the right hand of God to help all those who suffer for you, our only Mediator and Advocate.',
    ],
  },
  {
    uuid: 'f2ba9410-17d8-5c43-9c09-49bd8e52a3fb',
    section: 'Personal Devotion',
    title: 'For Grace in Fasting',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n130',
    paragraphs: [
      'O Lord, who for our sake didst fast forty days and forty nights: Give us grace to use such abstinence, that, our flesh being subdued to the Spirit, we may ever obey thy godly motions in righteousness and true holiness, to thy honour and glory, who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
    contemporary: [
      'O Lord, for our sake you fasted forty days and forty nights: Give us grace to use such abstinence, that, our flesh being subdued to the Spirit, we may ever obey your godly promptings in righteousness and true holiness, to your honor and glory; for with the Father and the Holy Spirit you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: '088ec5fb-fbc7-5faf-8493-5a6362b7127b',
    section: 'Personal Devotion',
    title: 'For the Right Use of God’s Gifts',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n268',
    paragraphs: [
      'O Lord God Almighty, who didst endue thy holy Apostle Barnabas with singular gifts of the Holy Ghost: Leave us not, we beseech thee, destitute of thy manifold gifts, nor yet of grace to use them always to thy honour and glory; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Lord God Almighty, you endued your holy Apostle Barnabas with singular gifts of the Holy Spirit: Do not leave us, we pray, destitute of your manifold gifts, nor yet of grace to use them always to your honor and glory; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '00ffaea9-e8b3-5153-a4e9-c02b113cb4d9',
    section: 'Personal Devotion',
    title: 'Amid the Changes and Chances of This Life',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n312',
    paragraphs: [
      'Assist us mercifully, O Lord, in these our supplications and prayers, and dispose the way of thy servants towards the attainment of everlasting salvation; that, among all the changes and chances of this mortal life, they may ever be defended by thy most gracious and ready help; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Assist us mercifully, O Lord, in these our supplications and prayers, and direct the way of your servants toward the attainment of everlasting salvation; that, among all the changes and chances of this mortal life, they may ever be defended by your most gracious and ready help; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'ac6d8a5f-d224-5db9-aa23-b9471a98ce3a',
    section: 'Personal Devotion',
    title: 'For Keeping in Body and Soul',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n354',
    paragraphs: [
      'O almighty Lord, and everlasting God, vouchsafe, we beseech thee, to direct, sanctify, and govern, both our hearts and bodies, in the ways of thy laws, and in the works of thy commandments; that through thy most mighty protection, both here and ever, we may be preserved in body and soul; through our Lord and Saviour Jesus Christ.',
    ],
    contemporary: [
      'O almighty Lord and everlasting God, direct, sanctify, and govern, we pray, both our hearts and bodies in the ways of your laws, and in the works of your commandments; that through your most mighty protection, both here and ever, we may be preserved in body and soul; through our Lord and Savior Jesus Christ.',
    ],
  },
  {
    uuid: 'f7206fd5-bd43-57c2-95de-f2365226011e',
    section: 'At Times of Prayer and Worship',
    title: 'When We Know Not What to Ask',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n313',
    paragraphs: [
      'Almighty God, the fountain of all wisdom, who knowest our necessities before we ask, and our ignorance in asking: We beseech thee to have compassion upon our infirmities; and those things, which for our unworthiness we dare not, and for our blindness we cannot ask, vouchsafe to give us for the worthiness of thy Son Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty God, the fountain of all wisdom, you know our necessities before we ask, and our ignorance in asking: Have compassion, we pray, upon our infirmities; and those things which for our unworthiness we dare not, and for our blindness we cannot ask, graciously give us for the worthiness of your Son Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '518b2a6a-a83d-5ca8-95b1-fd56dc000d0d',
    section: 'Thanksgivings',
    title: 'For Rain',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n87',
    paragraphs: [
      'O God our heavenly Father, who by thy gracious providence dost cause the former and the latter rain to descend upon the earth, that it may bring forth fruit for the use of man: We give thee humble thanks that it hath pleased thee, in our great necessity, to send us at the last a joyful rain upon thine inheritance, and to refresh it when it was dry, to the great comfort of us thy unworthy servants, and to the glory of thy holy Name; through thy mercies in Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God our heavenly Father, by your gracious providence you cause the early and the latter rain to descend upon the earth, that it may bring forth fruit for our use: We give you humble thanks that it has pleased you, in our great necessity, to send us at last a joyful rain upon your inheritance, and to refresh it when it was dry, to the great comfort of us your unworthy servants, and to the glory of your holy Name; through your mercies in Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '398e21ce-a20c-5247-9762-c182a7e30157',
    section: 'Thanksgivings',
    title: 'For Plenty',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n87',
    paragraphs: [
      'O most merciful Father, who of thy gracious goodness hast heard the devout prayers of thy Church, and turned our dearth and scarcity into cheapness and plenty: We give thee humble thanks for this thy special bounty; beseeching thee to continue thy loving-kindness unto us, that our land may yield us her fruits of increase, to thy glory and our comfort; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O most merciful Father, of your gracious goodness you have heard the devout prayers of your Church, and turned our dearth and scarcity into abundance and plenty: We give you humble thanks for this your special bounty, asking you to continue your loving-kindness to us, that our land may yield us its fruits of increase, to your glory and our comfort; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '65878976-240a-5cdf-9b5e-8e6f8e060477',
    section: 'Thanksgivings',
    title: 'For Restoring Public Peace at Home',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n88',
    paragraphs: [
      'O eternal God, our heavenly Father, who alone makest men to be of one mind in a house, and stillest the outrage of a violent and unruly people: We bless thy holy Name, that it hath pleased thee to appease the seditious tumults which have been lately raised up amongst us: most humbly beseeching thee to grant to all of us grace, that we may henceforth obediently walk in thy holy commandments; and leading a quiet and peaceable life, in all godliness and honesty, may continually offer unto thee our sacrifice of praise and thanksgiving for these thy mercies towards us; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O eternal God, our heavenly Father, you alone make people to be of one mind in a house, and still the outrage of a violent and unruly people: We bless your holy Name, that it has pleased you to appease the seditious tumults which have been lately raised up among us; most humbly asking you to grant to all of us grace, that we may henceforth obediently walk in your holy commandments; and leading a quiet and peaceable life, in all godliness and honesty, may continually offer to you our sacrifice of praise and thanksgiving for these your mercies toward us; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '3aef12dd-7544-5579-affb-df788d7885d0',
    section: 'Thanksgivings',
    title: 'For Deliverance from a Common Sickness',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n89',
    paragraphs: [
      'O Lord God, who hast wounded us for our sins, and consumed us for our transgressions, by thy late heavy and dreadful visitation; and now, in the midst of judgement remembering mercy, hast redeemed our souls from the jaws of death: We offer unto thy fatherly goodness ourselves, our souls and bodies which thou hast delivered, to be a living sacrifice unto thee, always praising and magnifying thy mercies in the midst of thy Church; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Lord God, you have wounded us for our sins, and consumed us for our transgressions, by your late heavy and dreadful visitation; and now, in the midst of judgment remembering mercy, you have redeemed our souls from the jaws of death: We offer to your fatherly goodness ourselves, our souls and bodies, which you have delivered, to be a living sacrifice to you, always praising and magnifying your mercies in the midst of your Church; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'f7db208c-f1de-54ff-bdf0-c377f48b46c1',
    section: 'Thanksgivings',
    title: 'For the End of a Common Sickness',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n89',
    paragraphs: [
      'We humbly acknowledge before thee, O most merciful Father, that all the punishments which are threatened in thy law might justly have fallen upon us, by reason of our manifold transgressions and hardness of heart: Yet seeing it hath pleased thee of thy tender mercy, upon our weak and unworthy humiliation, to assuage the contagious sickness wherewith we lately have been sore afflicted, and to restore the voice of joy and health into our dwellings: We offer unto thy Divine Majesty the sacrifice of praise and thanksgiving, lauding and magnifying thy glorious Name for such thy preservation and providence over us; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'We humbly acknowledge before you, O most merciful Father, that all the punishments which are threatened in your law might justly have fallen upon us, by reason of our manifold transgressions and hardness of heart. Yet seeing it has pleased you of your tender mercy, upon our weak and unworthy humiliation, to assuage the contagious sickness with which we lately have been sorely afflicted, and to restore the voice of joy and health into our dwellings: We offer to your Divine Majesty the sacrifice of praise and thanksgiving, lauding and magnifying your glorious Name for such preservation and providence over us; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'fe942d97-a07e-5ae1-824c-2ba0bee8d4e9',
    section: 'Those in Need',
    title: 'For a Husband and Wife Who Desire Children',
    source:
      'Service Book of the Holy Orthodox-Catholic Apostolic Church, tr. Isabel Hapgood (1906), p. 297',
    url: 'https://archive.org/details/servicebookofhol00orth_0/page/n336',
    paragraphs: [
      'Remember, O Lord our God, thy servant, <em>N.</em>, and thy handmaid, <em>N.</em>, and bless them. Grant them of the fruit of their bodies, fair children, concord of soul and of body: Exalt them like the cedars of Lebanon, like a luxuriant vine. Give them seed in number like unto the full ears of grain; that, having sufficiency in all things, they may abound in every work that is good and acceptable unto thee. And let them behold their children’s children, like a newly-planted olive-orchard, round about their table; that, obtaining favour in thy sight, they may shine like the stars of heaven, in thee, our God. For unto thee are due all glory, honour and worship, to the Father, and to the Son, and to the Holy Spirit, now, and ever, and unto ages of ages.',
    ],
    contemporary: [
      'Remember, O Lord our God, your servants, <em>N.</em> and <em>N.</em>, and bless them. Grant them of the fruit of their bodies, fair children, concord of soul and of body. Exalt them like the cedars of Lebanon, like a luxuriant vine. Give them offspring in number like the full ears of grain; that, having sufficiency in all things, they may abound in every work that is good and acceptable to you. And let them behold their children’s children, like a newly planted olive orchard, round about their table; that, obtaining favor in your sight, they may shine like the stars of heaven, in you, our God. For to you are due all glory, honor, and worship, to the Father, and to the Son, and to the Holy Spirit, now, and ever, and to ages of ages.',
    ],
  },
  {
    uuid: '444ebcc3-14f2-5189-821b-9a33d725f7a9',
    section: 'Those in Need',
    title: 'That a Woman May Be a Mother',
    source: 'The Gelasian Sacramentary (8th century), newly translated, p. 270',
    url: 'https://archive.org/details/gelasiansacrame00wilsgoog/page/n362',
    paragraphs: [
      'Almighty and everlasting God, who didst not deny a mother’s love even to the holy and ever-virgin Mary, who bore our Redeemer: Mercifully grant that thy handmaid may be a mother; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty and everlasting God, you did not deny a mother’s love even to the holy and ever-virgin Mary, who bore our Redeemer: Mercifully grant that your servant may be a mother; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '129b5553-311f-5e29-bad1-462b565de22c',
    section: 'Family and Personal Life',
    title: 'When Longing for a Child',
    source: 'Jeremy Taylor, A Collection of Offices (1657)',
    url: 'https://archive.org/details/wholeworksright37hebegoog/page/n352',
    paragraphs: [
      'I know, O God, that thou lovest to hear our prayers, and thou delightest in the humble, passionate and resigned desires of thy servants. Although, O God, I desire this blessing with an earnestness as great as any temporal favour, yet I humbly submit my desires, my interests, my content and all that I am or have to thy holy will and pleasure, humbly begging of thee that I may cheerfully suffer, and obediently do thy will, and choose what thou choosest, and observe the ways of thy providence, and revere thy judgement, and wait for thy mercy, and delight in thy dispensation, and expect that all things shall work together for good to them that fear thee.',
      'O let thy holy Spirit for ever be present with me, and make me to fear thee and to love thee above all the things in the world for ever, and then no ill can come unto thy servant: for whosoever loves thee cannot perish. Hear the prayer of thy servant, and relieve my sorrow, and sanctify my desires and accept me in the Son of thy love and of thy desires, our Lord and Saviour Jesus Christ.',
    ],
    contemporary: [
      'I know, O God, that you love to hear our prayers, and you delight in the humble, passionate, and resigned desires of your servants. Although, O God, I desire this blessing with an earnestness as great as any temporal favor, yet I humbly submit my desires, my interests, my content, and all that I am or have to your holy will and pleasure, humbly begging of you that I may cheerfully suffer, and obediently do your will, and choose what you choose, and observe the ways of your providence, and revere your judgment, and wait for your mercy, and delight in your dispensation, and expect that all things shall work together for good for those who fear you.',
      'O let your Holy Spirit for ever be present with me, and make me to fear you and to love you above all the things in the world for ever, and then no ill can come to your servant; for whoever loves you cannot perish. Hear the prayer of your servant, and relieve my sorrow, and sanctify my desires, and accept me in the Son of your love and of your desires, our Lord and Savior Jesus Christ.',
    ],
  },
  {
    uuid: 'abfb5ee2-2e3f-5c12-86c8-c941cb253cb0',
    section: 'Family and Personal Life',
    title: 'To Be a Joyful Mother of Children',
    source: 'Jeremy Taylor, A Collection of Offices (1657)',
    url: 'https://archive.org/details/wholeworksright37hebegoog/page/n351',
    paragraphs: [
      'O most gracious and eternal God, Father and Lord of all the creatures, thou didst sanctify marriage in the state of innocence, in the dwellings of paradise, and didst design it for the production of mankind, and didst give it as one of the first blessings of mankind. O be pleased to look upon thy handmaid who waits for thy mercy, and humbly begs of thy infinite goodness to make me partaker of that blessing which thou didst design to all the sons and daughters of Adam: thou, O God, hast the keys of heaven and hell, of rain and providence, of the womb and the grave: O make me a joyful mother of children, that thy handmaid may serve thee in increasing the number of thy redeemed ones, and may minister blessings to this family into which thou hast adopted me, and may bring comfort to my dear husband, whom do thou bless, and love, and sanctify for ever; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O most gracious and eternal God, Father and Lord of all creatures, you sanctified marriage in the state of innocence, in the dwellings of paradise, and designed it for the production of mankind, and gave it as one of the first blessings of mankind. Be pleased to look upon your servant who waits for your mercy, and humbly begs of your infinite goodness to make me partaker of that blessing which you designed for all the sons and daughters of Adam. You, O God, have the keys of heaven and hell, of rain and providence, of the womb and the grave: O make me a joyful mother of children, that your servant may serve you in increasing the number of your redeemed ones, and may minister blessings to this family into which you have adopted me, and may bring comfort to my dear husband, whom I ask you to bless, and love, and sanctify for ever; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '6e66d11c-77fe-5049-b4e5-623187727a99',
    section: 'Social Order',
    title: 'For All Who Labour',
    source: 'A Book of Prayers for Students (1915), pp. 51–52',
    url: 'https://archive.org/details/prayersforstuden00unknuoft/page/n54',
    paragraphs: [
      'We beseech thee, O Lord, mighty and pitiful, that thou wilt guide, protect, and inspire all those who learn and labour truly to get their own living.',
      'For men who face peril, for women who suffer pain; for those who till the earth, for those who tend machinery: We beseech thee, good Lord.',
      'For those who strive on the deep waters, for those who venture in far countries; for those who work in offices and warehouses, for those who labour at furnaces and in factories: We beseech thee, good Lord.',
      'For those who toil in mines, for those who buy and sell; for those who keep house, for those who train children: We beseech thee, good Lord.',
      'For all who live by strength of arm, for all who live by cunning of hand; for all who control, rule, or employ: We beseech thee, good Lord.',
      'And for all labour of the heart and brain: of the leader’s judgment, of the manager’s skill, of the doctor’s care, of the lawyer’s discernment, of the civilian’s discretion, of the scientist’s knowledge, of the scholar’s reason, of the writer’s wit, of the artist’s power, of the teacher’s patience, of the pastor’s zeal, of the prophet’s fire: We beseech thee, good Lord; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'We pray you, O Lord, mighty and merciful, to guide, protect, and inspire all those who learn and labor truly to earn their own living.',
      'For men who face peril, for women who suffer pain; for those who till the earth, for those who tend machinery: We pray you, good Lord.',
      'For those who strive on the deep waters, for those who venture in far countries; for those who work in offices and warehouses, for those who labor at furnaces and in factories: We pray you, good Lord.',
      'For those who toil in mines, for those who buy and sell; for those who keep house, for those who train children: We pray you, good Lord.',
      'For all who live by strength of arm, for all who live by skill of hand; for all who control, rule, or employ: We pray you, good Lord.',
      'And for all labor of the heart and brain: of the leader’s judgment, of the manager’s skill, of the doctor’s care, of the lawyer’s discernment, of the civilian’s discretion, of the scientist’s knowledge, of the scholar’s reason, of the writer’s wit, of the artist’s power, of the teacher’s patience, of the pastor’s zeal, of the prophet’s fire: We pray you, good Lord; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'db0d0f0f-77c5-5857-8a6e-8b8458503f59',
    section: 'Social Order',
    title: 'For Every One in His Calling',
    source: 'A Book of Offices and Prayers (1927), p. 160',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n173',
    paragraphs: [
      'O God, who ordereth all things both in heaven and earth; Grant that every man according to the business which he hath undertaken among the sons of men may know that he is thy servant therein, and whatsoever his hand findeth to do may do it in thy service and to thy glory; for Jesus Christ’s sake, our Lord.',
    ],
    contemporary: [
      'O God, you order all things both in heaven and on earth: Grant that all people, according to the work which they have undertaken in this world, may know that they are your servants in it, and whatever their hands find to do may do it in your service and to your glory; for the sake of Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'dad9c29a-14f0-5dda-84d1-651420c79306',
    section: 'Social Order',
    title: 'For the Overworked',
    source: 'A Book of Offices and Prayers (1927), p. 162',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n175',
    paragraphs: [
      'O God, who givest unto every man the work of his calling as a means of serving thee; Have mercy upon those whose outward occupations distract their minds from the due remembrance of thyself, and grant that their neglect may be pardoned, their forgetfulness remedied, their desires spiritualized, and their lives transformed; that so they may not perish by labouring for the world, but may be delivered from the world by a diligent reliance upon thy holy will; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God, you give to all people the work of their calling as a means of serving you: Have mercy upon those whose outward occupations distract their minds from the due remembrance of you, and grant that their neglect may be pardoned, their forgetfulness remedied, their desires made spiritual, and their lives transformed; that so they may not perish by laboring for the world, but may be delivered from the world by a diligent reliance upon your holy will; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'f402abc6-829f-5335-b1a5-8c27603284ea',
    section: 'Social Order',
    title: 'For Employers',
    source: 'Prayers for Priest and People, ed. John Wright (1898), p. 160',
    url: 'https://archive.org/details/prayersforpriest00wrig/page/n169',
    paragraphs: [
      'O God, merciful and just; We humbly beseech thee to sanctify the hearts of those who are in positions of authority and influence, that they may act justly toward all who are in their employ. Keep them from the spirit of oppression and wrong, and from forgetfulness of others. Help them to be tender-hearted to the suffering, liberal to the needy, and in all their dealings considerate and humane. Incline them rightly to use the influence thou hast given them, that at last they may give an account of their stewardship with joy and thankfulness; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God, merciful and just: We humbly pray you to sanctify the hearts of those who are in positions of authority and influence, that they may act justly toward all who are in their employ. Keep them from the spirit of oppression and wrong, and from forgetfulness of others. Help them to be tender-hearted to the suffering, liberal to the needy, and in all their dealings considerate and humane. Incline them rightly to use the influence you have given them, that at last they may give an account of their stewardship with joy and thankfulness; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '10e3627b-10d6-51dc-be5a-0ede6dae2271',
    section: 'Social Order',
    title: 'For Those Who Work in Offices',
    source: 'Sursum Corda: A Handbook of Intercession and Thanksgiving, p. 99',
    url: 'https://archive.org/details/sursumcordhandbo00freruoft/page/n110',
    paragraphs: [
      'O Master, who hast bid all men occupy till thou come to take account with thy servants, make all who are in positions of worldly trust to be faithful in the execution of them, that in the end when they render up their account unto thee, they may enter into the joy of thee their Lord; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
    contemporary: [
      'O Master, you have commanded us all to engage in business until you come to take account with your servants: Make all who are in positions of worldly trust to be faithful in the execution of them, that in the end, when they render up their account to you, they may enter into the joy of you their Lord; for with the Father and the Holy Spirit you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: 'e132972b-ae47-542a-9cb4-8fc7d0df6bc1',
    section: 'Social Order',
    title: 'For Those Who Work with Their Hands',
    source: 'Sursum Corda: A Handbook of Intercession and Thanksgiving, p. 99',
    url: 'https://archive.org/details/sursumcordhandbo00freruoft/page/n110',
    paragraphs: [
      'O blessed Saviour, who wast pleased thyself to be reckoned among the craftsmen, bless all those who labour with their hands, that their work may be done for thy honour, and rewarded with thy approval; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
    contemporary: [
      'O blessed Savior, you yourself were pleased to be reckoned among the craftsmen: Bless all those who labor with their hands, that their work may be done for your honor, and rewarded with your approval; for with the Father and the Holy Spirit you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: 'a4bd66db-b506-5f59-a629-5e0080d76d91',
    section: 'Social Order',
    title: 'For the Police',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), p. 142',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n227',
    paragraphs: [
      'O omnipresent God, grant that they who maintain outward order in our streets, abiding themselves in subjection to the law of thy Holy Spirit, may be kept in purity of heart, though they be witnesses of sin; and may have the fulness of thy grace, though they be kept by necessary duty from the offices of thy sanctuary, so that they may attain hereafter to thy heavenly city, where there shall be no more sin, nor any sorrow, but all shall rejoice in the light of thy sanctifying presence; through Christ our Lord.',
    ],
    contemporary: [
      'O omnipresent God, grant that those who maintain outward order in our streets, themselves abiding in subjection to the law of your Holy Spirit, may be kept in purity of heart, though they be witnesses of sin; and may have the fullness of your grace, though they be kept by necessary duty from the offices of your sanctuary; so that they may attain hereafter to your heavenly city, where there shall be no more sin, nor any sorrow, but all shall rejoice in the light of your sanctifying presence; through Christ our Lord.',
    ],
  },
  {
    uuid: '678e6ae1-b1aa-5146-84c9-39b954f5a155',
    section: 'Social Order',
    title: 'For Teachers',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), p. 128',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n213',
    paragraphs: [
      'Almighty God, who by thy Holy Spirit dost teach thy faithful people what alone is worthy of knowledge; Grant unto all who have the guardianship of children, that by the same Spirit working with them, they may diligently instruct those who are committed to their charge to do the works of piety which befit their years; and train them also so to make progress in learning, that in riper age they may glorify thy holy Name, and help forward the edification of thy Church by counsel, example, and prayer; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty God, by your Holy Spirit you teach your faithful people what alone is worthy of knowledge: Grant to all who have the guardianship of children, that by the same Spirit working with them, they may diligently instruct those who are committed to their charge to do the works of piety which befit their years; and train them also so to make progress in learning, that in riper age they may glorify your holy Name, and help forward the edification of your Church by counsel, example, and prayer; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'fd03812a-2907-5fd7-adf1-94f2cd722650',
    section: 'Social Order',
    title: 'For Nurses',
    source: 'Sursum Corda: A Handbook of Intercession and Thanksgiving, p. 193',
    url: 'https://archive.org/details/sursumcordhandbo00freruoft/page/n204',
    paragraphs: [
      'O good Jesu, who hast said, Inasmuch as ye do it unto one of the least of these my brethren, ye do it unto me, look upon those of thy servants who have been called by thee to tend thy sick and suffering children. Give them patience and tenderness, wisdom and truthfulness, and the special guidance of thy Holy Spirit in their work; so that they may faithfully minister to those to whom thou shalt send them, in thee and for thee, and may be found worthy, at the last, to receive thy eternal reward; for thine own merits’ sake.',
    ],
    contemporary: [
      'O good Jesus, you have said, “Inasmuch as you do it to one of the least of these my brethren, you do it to me”: Look upon those of your servants who have been called by you to tend your sick and suffering children. Give them patience and tenderness, wisdom and truthfulness, and the special guidance of your Holy Spirit in their work; so that they may faithfully minister to those to whom you shall send them, in you and for you, and may be found worthy, at the last, to receive your eternal reward; for your own merits’ sake.',
    ],
  },
  {
    uuid: '003f1bb4-837c-5d58-ac64-9a88d13737c7',
    section: 'Social Order',
    title: 'For Medical Students',
    source: 'Prayers for Priest and People, ed. John Wright (1898), p. 157',
    url: 'https://archive.org/details/prayersforpriest00wrig/page/n166',
    paragraphs: [
      'Almighty Lord, who hast made our bodies to be the temples of the Holy Ghost; Give, we pray thee, to all those who are engaged in the study of man’s physical nature, that reverence for thee and for thy works which will lead them to love and adore thy Name. When called to minister to the suffering may they by their godly example influence the souls as well as the bodies of the sick. While they seek to heal others, may they also be healed of every spiritual ill; through the great Physician of souls, Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty Lord, you have made our bodies to be the temples of the Holy Spirit: Give, we pray, to all those who are engaged in the study of our physical nature, that reverence for you and for your works which will lead them to love and adore your Name. When called to minister to the suffering may they by their godly example influence the souls as well as the bodies of the sick. While they seek to heal others, may they also be healed of every spiritual ill; through the great Physician of souls, Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'db63ee3b-79c8-5c6c-9180-388179468107',
    section: 'Social Order',
    title: 'For Those Engaged in Works of Mercy',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), pp. 128–129',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n213',
    paragraphs: [
      'Bless, O Lord, we beseech thee, all those who are devoted to serve thee in works of charity, as well for the training of the young as for the reclaiming of the fallen. Also those who are occupied in the visiting of the sick, the poor, and the ignorant. Accept their labours, and grant that while they sympathise with others in their necessity and sorrow, they may bring them to share the joy of the Divine Life wherein they live, and may with them attain to that fulness of spiritual perfection which they desire; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Bless, O Lord, we pray, all those who are devoted to serve you in works of charity, as well for the training of the young as for the reclaiming of the fallen; and also those who are occupied in the visiting of the sick, the poor, and the ignorant. Accept their labors, and grant that while they sympathize with others in their necessity and sorrow, they may bring them to share the joy of the Divine Life in which they live, and may with them attain to that fullness of spiritual perfection which they desire; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '9181cba4-0baa-5c98-badc-c8f9b9a7597e',
    section: 'Social Order',
    title: 'For Inventors and Engineers',
    source: 'Walter Rauschenbusch, For God and the People (1910), pp. 67–68',
    url: 'https://archive.org/details/forgodpeoplepray00raus/page/n72',
    paragraphs: [
      'We praise thee, O Lord, for that mysterious spark of thy light within us, the intellect of man, for thou hast kindled it in the beginning and by the breath of thy spirit it has grown to flaming power in our race. We rejoice in the men of genius and intellectual vision who discern the undiscovered applications of thy laws and dig the deeper springs through which the hidden forces of thy world may well up to the light of day.',
      'Grant them, we pray thee, the divine humility of thine elect souls, to realize that they are sent of thee as brothers and helpers of men and that the powers within them are but part of the vast equipment of humanity, entrusted to them for the common use. May they bow to the law of Christ and live, not to be served, but to give their abilities for the emancipation of the higher life of man; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'We praise you, O Lord, for that mysterious spark of your light within us, the human intellect, for you kindled it in the beginning, and by the breath of your spirit it has grown to flaming power in our race. We rejoice in those of genius and intellectual vision who discern the undiscovered applications of your laws and dig the deeper springs through which the hidden forces of your world may well up to the light of day.',
      'Grant them, we pray, the divine humility of your elect souls, to realize that they are sent by you as brothers and helpers of mankind and that the powers within them are but part of the vast equipment of humanity, entrusted to them for the common use. May they bow to the law of Christ and live, not to be served, but to give their abilities for the emancipation of the higher life of mankind; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '1a3aa0eb-cfbf-5535-9e6a-027896a54b29',
    section: 'Social Order',
    title: 'For Scholars, Scientists, and Writers',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), pp. 127–128',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n212',
    paragraphs: [
      'O thou Fountain of Wisdom, who givest to all men liberally and upbraidest not; Grant that those on whom thou hast bestowed intelligence for the knowledge of earthly things, may have the eyes of their understanding opened to the knowledge of things divine, and so fill them with thy holy inspiration that they, subjecting their reason to thine eternal truth, may with purity of heart and integrity of faith both bring to nought the falsehood of men of corrupt mind, and set forward the authority of thy most holy revelation, to the saving of their own souls, and of others also; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Fountain of Wisdom, you give to all liberally and without reproach: Grant that those on whom you have bestowed intelligence for the knowledge of earthly things, may have the eyes of their understanding opened to the knowledge of things divine, and so fill them with your holy inspiration that they, subjecting their reason to your eternal truth, may with purity of heart and integrity of faith both bring to nothing the falsehood of those of corrupt mind, and set forward the authority of your most holy revelation, to the saving of their own souls, and of others also; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'db15f24d-caa1-5c28-8180-6b35c51be0c3',
    section: 'Social Order',
    title: 'For Artists',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), pp. 135–136',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n220',
    paragraphs: [
      'O thou that art altogether lovely and fairest amongst the sons of men, reveal thy beauty to all who are engaged in works of art and natural representation, and sanctify the works of their calling, so that thou thyself mayest be revealed in them, and they may wake up hereafter in thy likeness, who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
    contemporary: [
      'O Lord, you are altogether lovely and fairest among the sons of men: Reveal your beauty to all who are engaged in works of art and natural representation, and sanctify the works of their calling, so that you yourself may be revealed in them, and they may wake up hereafter in your likeness; for with the Father and the Holy Spirit you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: 'd29e42d2-00e7-5287-b943-f72335f42eaa',
    section: 'Social Order',
    title: 'For Pilots and Air Crews',
    source: 'A Prayer Book for Soldiers and Sailors (1917), p. 44',
    url: 'https://archive.org/details/fsailo00pres/page/n47',
    paragraphs: [
      'O thou who bringest the winds out of thy treasures, let thy guiding and protecting hand be about our airmen; and help those who love them to feel that underneath are the everlasting arms; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God, you bring the winds out of your treasuries: Let your guiding and protecting hand be about our air crews; and help those who love them to feel that underneath are the everlasting arms; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '9616af8a-72c2-50f4-a61a-c43f8f2626f0',
    section: 'Social Order',
    title: 'For Chaplains',
    source: 'A Prayer Book for Soldiers and Sailors (1917), p. 44',
    url: 'https://archive.org/details/fsailo00pres/page/n47',
    paragraphs: [
      'Remember, O Lord, our chaplains and all those whom thou hast called to minister to men’s souls. Give them great gifts of holiness and love, that in thy Name they may open the eyes of the blind, strengthen the weak and confirm the strong, comfort those who suffer and speak peace to the dying. Grant by thy grace that in all their ministrations, in all their life and communications, they may shepherd the souls committed to their care and advance the honour of our Saviour and his kingdom. In his Name we pray.',
    ],
    contemporary: [
      'Remember, O Lord, our chaplains and all those whom you have called to minister to the souls of others. Give them great gifts of holiness and love, that in your Name they may open the eyes of the blind, strengthen the weak and confirm the strong, comfort those who suffer and speak peace to the dying. Grant by your grace that in all their ministrations, in all their life and communications, they may shepherd the souls committed to their care and advance the honor of our Savior and his kingdom. In his Name we pray.',
    ],
  },
  {
    uuid: 'a8f3dc84-b7a0-5e14-9361-5ab6f9d03c2a',
    section: 'Family and Personal Life',
    title: 'For Those Considering Marriage',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), p. 58',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n143',
    paragraphs: [
      'Guide, we beseech thee, O Lord, thy servants, <em>N.</em> and <em>N.</em>, who are purposing to be married, that they, choosing that condition of life in which best to glorify thee, and that companion of their married life, if they do marry, who may best help them to serve thee, may not be drawn away from thy love by any earthly ties, but may rather be bound the more closely to thyself in the ties of an earthly love which thou hast blest; through Jesus Christ our Saviour.',
    ],
    contemporary: [
      'Guide, we pray, O Lord, your servants, <em>N.</em> and <em>N.</em>, who are considering marriage, that they, choosing that condition of life in which best to glorify you, and that companion of their married life, if they do marry, who may best help them to serve you, may not be drawn away from your love by any earthly ties, but may rather be bound the more closely to you in the ties of an earthly love which you have blessed; through Jesus Christ our Savior.',
    ],
  },
  {
    uuid: '1b4358b6-ebc1-5991-bf43-26319ec8e822',
    section: 'Family and Personal Life',
    title: 'For My Wife',
    source: 'Sursum Corda: A Handbook of Intercession and Thanksgiving, p. 137',
    url: 'https://archive.org/details/sursumcordhandbo00freruoft/page/n148',
    paragraphs: [
      'O God, who hast ordained holy marriage as a great mystery, bless her whom thou hast ordained to be my partner in that holy estate; let nothing separate us from each other’s love, nor, above all, from thine, both here and hereafter; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God, you have ordained holy marriage as a great mystery: Bless her whom you have ordained to be my partner in that holy estate; let nothing separate us from each other’s love, nor, above all, from yours, both here and hereafter; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'c8fe7a0f-bedc-52b1-a25d-7c223a70e64f',
    section: 'Family and Personal Life',
    title: 'For My Husband',
    source: 'Sursum Corda: A Handbook of Intercession and Thanksgiving, p. 137',
    url: 'https://archive.org/details/sursumcordhandbo00freruoft/page/n148',
    paragraphs: [
      'Grant, O Lord, that nothing upon my part may hinder the good desires which thou hast put into my husband’s heart, but enable me rather to soothe him in perplexity, to cheer him in difficulty, to refresh him in weariness, and, as far as may be, to advise him in doubt; that my fellowship may be no impediment to the development within him of every Christian grace, but our united prayers may ascend acceptably before thee; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Grant, O Lord, that nothing on my part may hinder the good desires which you have put into my husband’s heart, but enable me rather to soothe him in perplexity, to cheer him in difficulty, to refresh him in weariness, and, as far as may be, to advise him in doubt; that my fellowship may be no impediment to the development within him of every Christian grace, but our united prayers may ascend acceptably before you; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'fbb44014-cfb4-5f30-a654-57d094c99279',
    section: 'Family and Personal Life',
    title: 'For a Husband and Wife Who Are at Odds',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), p. 179',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n264',
    paragraphs: [
      'Be merciful, O Lord, and pardon the infirmities of thy servants; draw them unto thyself in perfect love, that in thy love they may find a bond of union continually abiding; and grant that as they are united together by thy providence, they may increase in love one towards the other by thy grace, and in the exercise of self-restraint and mutual forbearance may so dwell together in peace and holiness, that their life on earth may be a foretaste of the indissoluble communion of thy glorified saints; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Be merciful, O Lord, and pardon the infirmities of your servants; draw them to yourself in perfect love, that in your love they may find a bond of union continually abiding; and grant that as they are united together by your providence, they may increase in love toward one another by your grace, and in the exercise of self-restraint and mutual forbearance may so dwell together in peace and holiness, that their life on earth may be a foretaste of the indissoluble communion of your glorified saints; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '4b7666c6-9f8f-5a5f-bdf4-5123c3b11728',
    section: 'Family and Personal Life',
    title: 'For a Husband and Wife Who Must Live Apart',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), p. 59',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n144',
    paragraphs: [
      'O heavenly Father, in whose love thy creatures find a continuing bond of communion, be gracious unto thy servants, <em>N.</em> and <em>N.</em>, and grant unto them a happy reunion in the joy of that love which thou hast blest. Suffer not their outward separation to occasion any estrangement of heart, but enable them so to advance in thy love, that they may love one another with the greater purity and the deeper affection, and may finally come to dwell together in the glorified company of thine elect; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O heavenly Father, in whose love your creatures find a continuing bond of communion, be gracious to your servants, <em>N.</em> and <em>N.</em>, and grant them a happy reunion in the joy of that love which you have blessed. Do not allow their outward separation to occasion any estrangement of heart, but enable them so to advance in your love, that they may love one another with the greater purity and the deeper affection, and may finally come to dwell together in the glorified company of your elect; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'f2eac6f4-086c-58d9-bad7-b7d94f29a0c4',
    section: 'Family and Personal Life',
    title: 'For Families That Are Divided',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), p. 172',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n257',
    paragraphs: [
      'O God, who makest men to be of one mind in an house; Have mercy upon all who, through the frailty of nature, the distractions of the world, or the malice of the devil, are kept from that mutual love and union which befits thy children. Grant that by the sacrifice of their own will they may be enabled to keep the unity of the Spirit in the bond of peace, and losing the thought of self, may find the joy of thy divine control as the law of life to thy redeemed, so that they may walk in love one towards another upon earth, and may be made meet to be joined together in the indissoluble fellowship of thine everlasting kingdom; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God, you make people to be of one mind in a house: Have mercy upon all who, through the frailty of nature, the distractions of the world, or the malice of the devil, are kept from that mutual love and union which befits your children. Grant that by the sacrifice of their own will they may be enabled to keep the unity of the Spirit in the bond of peace, and losing the thought of self, may find the joy of your divine control as the law of life to your redeemed, so that they may walk in love toward one another on earth, and may be made worthy to be joined together in the indissoluble fellowship of your everlasting kingdom; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'eb484ce5-7332-50d6-8dae-577bd0afbcee',
    section: 'Family and Personal Life',
    title: 'For Brothers and Sisters',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), p. 73',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n158',
    paragraphs: [
      'O heavenly Father, strengthen me and my <em>brothers and sisters</em> in the holy bonds of thy love, by drawing us all to an increasing love of thyself, till the brotherhood which has begun upon earth shall be perfected in thy heavenly kingdom; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O heavenly Father, strengthen me and my <em>brothers and sisters</em> in the holy bonds of your love, by drawing us all to an increasing love of you, till the fellowship which has begun on earth shall be perfected in your heavenly kingdom; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '6503d6f8-25b9-5f3c-864e-077cb5f6c695',
    section: 'Family and Personal Life',
    title: 'After a Quarrel with Brothers or Sisters',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), pp. 75–76',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n160',
    paragraphs: [
      'O most gracious and merciful God and Father, accept my prayer on behalf of my dear <em>brothers and sisters</em>. Pardon our coldness, bitterness, want of love, divisions, self-seeking, and ill-tempers. Convert us wholly to the love of thyself, that, being taught of thee to love one another, we may be enabled to love thee, though we see thee not, until we see thee as thou art, and love thee according to the fulness of thy manifestation. Pardon me whereinsoever I have offended. Bless <em>N.</em>, grant that we may mutually forgive, and dwell together in unity as members of one earthly family, and partakers of one heavenly hope, in the unity of the Body of thy Son Jesus Christ, our only Mediator and Advocate.',
    ],
    contemporary: [
      'O most gracious and merciful God and Father, accept my prayer on behalf of my dear <em>brothers and sisters</em>. Pardon our coldness, bitterness, want of love, divisions, self-seeking, and ill tempers. Convert us wholly to the love of you, that, being taught by you to love one another, we may be enabled to love you, though we do not see you, until we see you as you are, and love you according to the fullness of your manifestation. Pardon me wherever I have offended. Bless <em>N.</em>, grant that we may mutually forgive, and dwell together in unity as members of one earthly family, and partakers of one heavenly hope, in the unity of the Body of your Son Jesus Christ, our only Mediator and Advocate.',
    ],
  },
  {
    uuid: 'eb769de5-a11f-5f78-97be-8c67b9072f35',
    section: 'Family and Personal Life',
    title: 'For a Child Who Has Gone Astray',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), p. 72',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n157',
    paragraphs: [
      'Lord, have mercy upon my child, fallen under the snares of the Wicked One; and as thou lovest <em>him</em> with a love more perfect than mine own, so restore <em>him</em> to penitence in answer to my prayer; and grant that <em>he</em>, acknowledging thee as <em>his</em> Father, may yet be acknowledged of thee, and admitted to the glory of thy children; through thine unspeakable mercy in Jesus Christ.',
    ],
    contemporary: [
      'Lord, have mercy upon my child, fallen under the snares of the Wicked One; and as you love <em>him</em> with a love more perfect than my own, so restore <em>him</em> to penitence in answer to my prayer; and grant that <em>he</em>, acknowledging you as <em>his</em> Father, may yet be acknowledged by you, and admitted to the glory of your children; through your unspeakable mercy in Jesus Christ.',
    ],
  },
  {
    uuid: '06651a01-14d2-5f94-98ea-34a2aa957297',
    section: 'Family and Personal Life',
    title: 'For a Child Leaving Home for School',
    source:
      'A Chain of Prayer Across the Ages, ed. Selina Fitzherbert Fox (1913), p. 206',
    url: 'https://archive.org/details/chainofprayeracr00foxsuoft/page/n227',
    paragraphs: [
      'O Lord God Almighty, bless, we beseech thee, with thy grace the child of this family about to leave the shadow of home, for the discipline and companionship of school. Keep <em>him</em> from all dangers of body and soul. Grant <em>him</em> perfect truth and purity in thought, word, and deed. May <em>he</em> daily grow in favour with thee and with man, and be prepared to serve thee faithfully all the days of <em>his</em> life; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Lord God Almighty, bless, we pray, with your grace the child of this family about to leave the shelter of home for the discipline and companionship of school. Keep <em>him</em> from all dangers of body and soul. Grant <em>him</em> perfect truth and purity in thought, word, and deed. May <em>he</em> daily grow in favor with you and with others, and be prepared to serve you faithfully all the days of <em>his</em> life; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'c64a1f09-aa7c-5fd7-a64c-8307ee44bb08',
    section: 'Family and Personal Life',
    title: 'For a Son or Daughter Beginning Work',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), p. 72',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n157',
    paragraphs: [
      'O Lord, grant that my <em>son</em> may be so protected of thee in the business which <em>he</em> is about to undertake, that in all success <em>he</em> may acknowledge thee as <em>his</em> Helper, and in all failure may find thee as <em>his</em> Refuge; and teach <em>him</em> in all things earnestly to strive after the best gifts, that <em>his</em> coming years may be crowned with the fulness of thy favour in this world, and life everlasting in the world that is to come; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Lord, grant that my <em>son</em> may be so protected by you in the business which <em>he</em> is about to undertake, that in all success <em>he</em> may acknowledge you as <em>his</em> Helper, and in all failure may find you as <em>his</em> Refuge; and teach <em>him</em> in all things earnestly to strive after the best gifts, that <em>his</em> coming years may be crowned with the fullness of your favor in this world, and life everlasting in the world to come; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '97a993b0-3440-5342-9eca-89dac5338611',
    section: 'Family and Personal Life',
    title: 'For a Guest',
    source: 'Walter Rauschenbusch, For God and the People (1910), pp. 41–42',
    url: 'https://archive.org/details/forgodpeoplepray00raus/page/n46',
    paragraphs: [
      'Our Father, we rejoice in the guest who sits at meat with us, for our food is the more welcome because <em>he</em> shares it, and our home the dearer because it shelters <em>him</em>. Grant that in the happy exchange of thought and affection we may realize anew that all our gladness comes from the simple fellowship of our human kind, and that we are rich as long as we are loved.',
    ],
    contemporary: [
      'Our Father, we rejoice in the guest who sits at table with us, for our food is the more welcome because <em>he</em> shares it, and our home the dearer because it shelters <em>him</em>. Grant that in the happy exchange of thought and affection we may realize anew that all our gladness comes from the simple fellowship of our human kind, and that we are rich as long as we are loved.',
    ],
  },
  {
    uuid: '4e90d957-f662-5969-82ef-25e8a4ede82b',
    section: 'Those in Need',
    title: 'For the Homeless',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), pp. 145–146',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n230',
    paragraphs: [
      'O Lord Jesus Christ, who hadst not where to lay thy head, have mercy upon all those who are destitute of any earthly home. Thou hast borne their grief: pardon thou their sin. Give them the desire of industry and the opportunity of honest labour, that they may dwell peaceably upon the earth, until they come to those mansions which thou hast provided in thy Father’s house for all who will return through thyself into the way of salvation; where, with the Father and the Holy Ghost, thou livest and reignest, one God, world without end.',
    ],
    contemporary: [
      'O Lord Jesus Christ, you had nowhere to lay your head: Have mercy upon all those who are destitute of any earthly home. You have borne their grief: pardon their sin. Give them the desire for industry and the opportunity of honest labor, that they may dwell peaceably on the earth, until they come to those mansions which you have provided in your Father’s house for all who will return through you into the way of salvation; where, with the Father and the Holy Spirit, you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: '5534e47c-69cb-52c3-ad17-b905046e8f72',
    section: 'Those in Need',
    title: 'For One Who Is Losing the Powers of the Mind',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), pp. 98–99',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n183',
    paragraphs: [
      'O Almighty God, who givest to all men liberally, and withdrawest thy gifts according to the wise dispensation of thy love, have mercy upon thy servant <em>N.</em>, and pour out on <em>him</em> thy grace, that <em>he</em> may give <em>himself</em> up into thy hands without reserve. May thy Holy Spirit so rule <em>his</em> heart, that <em>he</em>, abiding in thy peace, may be thankful to exercise, according to the measure of thine appointment, those faculties which thou givest <em>him</em>, and in submission to thy will may find the illumination of thy heavenly wisdom.',
      'Whatever of earthly knowledge thou mayest withdraw from <em>his</em> mind, suffer <em>him</em> not to lose that knowledge of thee wherein our everlasting life consists. Whatever delusions may from time to time disquiet <em>his</em> outer thoughts, suffer not the deceits of the tempter to draw <em>him</em> away from the blessedness of communion with thee. Give thy holy angels charge concerning <em>him</em>, and even through the darkness compass <em>him</em> round; protect <em>him</em> evermore, and grant that, in body, soul, and spirit, <em>he</em> may in the end be presented faultless before the throne of thy Majesty; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Almighty God, you give to all liberally, and withdraw your gifts according to the wise dispensation of your love: Have mercy upon your servant <em>N.</em>, and pour out on <em>him</em> your grace, that <em>he</em> may give <em>himself</em> up into your hands without reserve. May your Holy Spirit so rule <em>his</em> heart, that <em>he</em>, abiding in your peace, may be thankful to exercise, according to the measure of your appointment, those faculties which you give <em>him</em>, and in submission to your will may find the illumination of your heavenly wisdom.',
      'Whatever of earthly knowledge you may withdraw from <em>his</em> mind, do not let <em>him</em> lose that knowledge of you in which our everlasting life consists. Whatever delusions may from time to time disquiet <em>his</em> outer thoughts, do not let the deceits of the tempter draw <em>him</em> away from the blessedness of communion with you. Give your holy angels charge concerning <em>him</em>, and even through the darkness surround <em>him</em>; protect <em>him</em> evermore, and grant that, in body, soul, and spirit, <em>he</em> may in the end be presented faultless before the throne of your Majesty; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '6a6f0d3d-8b55-53fe-ae22-f02171330aef',
    section: 'Those in Need',
    title: 'For One Troubled in Body and Mind',
    source: 'The Priest’s Prayer Book (1906), p. 132',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n149',
    paragraphs: [
      'O Lord Jesu Christ, who in thine Agony wast sore troubled; look, we beseech thee, mercifully upon thy servant, grant unto <em>his</em> body relief from pain, and to <em>his</em> mind that peace which passeth all understanding, that <em>he</em> may rest on thee for evermore; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
    contemporary: [
      'O Lord Jesus Christ, in your Agony you were deeply troubled: Look, we pray, mercifully upon your servant; grant to <em>his</em> body relief from pain, and to <em>his</em> mind that peace which passes all understanding, that <em>he</em> may rest on you for evermore; for with the Father and the Holy Spirit you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: '61fa5018-6693-5639-b650-b3d951667ea9',
    section: 'Those in Need',
    title: 'For Those Whose Suffering Is Not Understood',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), p. 90',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n175',
    paragraphs: [
      'O God, forasmuch as the hearts of all men and their several needs are open unto thee, comfort, we beseech thee, with thy grace all those who, in the midst of natural suffering, are destitute of any who can sympathise with their pain. Grant that they, thus finding the insufficiency of earthly love, may seek that strength which thou art ever ready to impart, and that their relatives, beholding in them the manifest operation of thy Holy Spirit, may praise thee on their behalf, and be brought to the more perfect exercise of the due charity towards them; through Jesus Christ.',
    ],
    contemporary: [
      'O God, since all hearts and their various needs are open to you, comfort, we pray, with your grace all those who, in the midst of natural suffering, are destitute of any who can sympathize with their pain. Grant that they, thus finding the insufficiency of earthly love, may seek that strength which you are ever ready to impart, and that their relatives, beholding in them the manifest operation of your Holy Spirit, may praise you on their behalf, and be brought to the more perfect exercise of due charity toward them; through Jesus Christ.',
    ],
  },
  {
    uuid: '95e7b9c4-9aea-5eff-92ee-72e8800ee563',
    section: 'Those in Need',
    title: 'For Those Unkindly Treated at Home',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), pp. 146–147',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n231',
    paragraphs: [
      'O holy God, and most loving Father, be thou the solace of all those who are suffering through others’ unkindness. Grant that they may not be driven into sin by the conduct of others, but, returning good for evil, may grow in grace, and win others to thy love; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O holy God and most loving Father, be the solace of all those who are suffering through the unkindness of others. Grant that they may not be driven into sin by the conduct of others, but, returning good for evil, may grow in grace, and win others to your love; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'f356cf58-737d-5934-91c0-36addd13309b',
    section: 'Those in Need',
    title: 'For a Widow',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), p. 131',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n216',
    paragraphs: [
      'O Lord, comfort this thy servant in the loneliness of her widowhood, even as thou didst vouchsafe to comfort the widow of Sarepta by the ministry of Elias the Prophet; and grant unto her, in chaste devotion to thyself, to put away the remembrance of former pleasures, and, meditating by day and night upon thy law, to find in thee the repose of her soul. Let her ever act with discretion and mercy, tempering beneficence with humility, dignity with openness of heart, and sobriety with kindliness of demeanour, that she may bring forth fruit sixty-fold, and serving thee as Anna the Prophetess, in fasting and prayer, with a devout mind, may be found worthy of thy glory in the great day; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Lord, comfort this your servant in the loneliness of her widowhood, even as you comforted the widow of Zarephath by the ministry of Elijah the Prophet; and grant her, in chaste devotion to you, to put away the remembrance of former pleasures, and, meditating by day and night upon your law, to find in you the repose of her soul. Let her ever act with discretion and mercy, tempering beneficence with humility, dignity with openness of heart, and sobriety with kindliness of demeanor, that she may bring forth fruit sixtyfold, and serving you as Anna the Prophetess did, in fasting and prayer, with a devout mind, may be found worthy of your glory in the great day; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'd1510baa-eeec-514c-b458-9b8fb9e145f4',
    section: 'Those in Need',
    title: 'For Those Who Have Lost Their Property',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), pp. 124–125',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n209',
    paragraphs: [
      'Almighty God, and heavenly Father, who givest and takest away according to the wisdom of thy love, grant that they who have lost the property which once was theirs upon earth, may be drawn the more earnestly to make sure of their heavenly inheritance, that being poor in spirit, they may attain thy kingdom and be partakers of thy true riches; through Jesus Christ thy Son, our Lord.',
    ],
    contemporary: [
      'Almighty God and heavenly Father, you give and take away according to the wisdom of your love: Grant that those who have lost the property which once was theirs on earth may be drawn the more earnestly to make sure of their heavenly inheritance, that being poor in spirit, they may attain your kingdom and be partakers of your true riches; through Jesus Christ your Son, our Lord.',
    ],
  },
  {
    uuid: '00da6f35-c6fc-5692-b357-dd5a1eaf7c7c',
    section: 'Those in Need',
    title: 'For the Falsely Accused',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), p. 143',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n228',
    paragraphs: [
      'O Lord Jesus Christ, who didst bear the reproach of sin, though thou hadst done nothing amiss, have mercy upon all who are falsely accused, and grant them with such meekness to bear their trouble, that they may obtain pardon for all their sins, through thy merits, in the day when thou shalt judge the secrets of all men.',
    ],
    contemporary: [
      'O Lord Jesus Christ, you bore the reproach of sin, though you had done nothing amiss: Have mercy upon all who are falsely accused, and grant them to bear their trouble with such meekness, that they may obtain pardon for all their sins, through your merits, in the day when you shall judge the secrets of all hearts.',
    ],
  },
  {
    uuid: '5cdc9e0c-630d-5e82-9f05-87a969626fbb',
    section: 'Those in Need',
    title: 'For Those Going to Law',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), p. 147',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n232',
    paragraphs: [
      'Grant, O Lord, that they who are now at variance may be brought to harmony and goodwill, and seeking for themselves no more than is just, may be ready to forgive one another in love whatever earthly justice cannot set right, that they may find peace amongst themselves and reconciliation towards thee; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Grant, O Lord, that those who are now at variance may be brought to harmony and goodwill, and seeking for themselves no more than is just, may be ready to forgive one another in love whatever earthly justice cannot set right, that they may find peace among themselves and reconciliation toward you; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '114fdf9a-2f4a-5458-8222-047ce0d71280',
    section: 'Those in Need',
    title: 'For the Tempted',
    source: 'Sursum Corda: A Handbook of Intercession and Thanksgiving, p. 75',
    url: 'https://archive.org/details/sursumcordhandbo00freruoft/page/n86',
    paragraphs: [
      'Good Jesu, who didst vouchsafe to be tempted as we, to overcome Satan for us and in us; teach the tempted swiftly to hold to thee; hold them, lest they fall; raise them, if they give way; cheer them, if they despond; make them to hold tighter to thee; and never let us for an instant let thee go, until thou bless us.',
    ],
    contemporary: [
      'O good Jesus, you were willing to be tempted as we are, to overcome Satan for us and in us: Teach the tempted swiftly to hold to you; hold them, lest they fall; raise them, if they give way; cheer them, if they despond; make them hold tighter to you; and never let us for an instant let you go, until you bless us.',
    ],
  },
  {
    uuid: '5b926add-a810-57dd-9927-5c3c5c39d1ab',
    section: 'Those in Need',
    title: 'For Those in Doubt',
    source: 'Sursum Corda: A Handbook of Intercession and Thanksgiving, p. 75',
    url: 'https://archive.org/details/sursumcordhandbo00freruoft/page/n86',
    paragraphs: [
      'O Lord our Light and our Salvation, banish the night of gloom and ignorance, and grant to those in doubt the illumination of truth and of knowledge: that their hope may be firmly set in thee, and the assaults of malicious foes may be brought to naught. Establish their confidence upon a rock of stone, that, surely grounded in the faith of Christ, they may be built up in love to their highest perfection.',
    ],
    contemporary: [
      'O Lord our Light and our Salvation, banish the night of gloom and ignorance, and grant to those in doubt the illumination of truth and of knowledge; that their hope may be firmly set in you, and the assaults of malicious foes may be brought to nothing. Establish their confidence upon a rock of stone, that, surely grounded in the faith of Christ, they may be built up in love to their highest perfection.',
    ],
  },
  {
    uuid: '600ffb03-b5ae-5320-9eb8-fe45c9c73999',
    section: 'The Church',
    title: 'In the Vacancy of a Parish',
    source: 'A Book of Offices (1917), p. 156',
    url: 'https://archive.org/details/bookofofficesser00epis/page/n165',
    paragraphs: [
      'Almighty and everlasting God, who dost govern all things in heaven and earth; Grant, we beseech thee, of thy loving-kindness, to this thy flock a <em>Pastor</em> who shall by holiness of life, wisdom in ruling, and faithfulness in teaching, be well-pleasing unto thee, and by watchfulness and zeal promote thy glory and the salvation of souls; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty and everlasting God, you govern all things in heaven and on earth: Grant, we pray, of your loving-kindness, to this your flock a <em>Pastor</em> who shall by holiness of life, wisdom in ruling, and faithfulness in teaching be well-pleasing to you, and by watchfulness and zeal promote your glory and the salvation of souls; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'edf9c2e3-b0a0-56f3-8c25-38a62289d141',
    section: 'The Church',
    title: 'For Sunday School Teachers',
    source: 'A Book of Offices and Prayers (1927), pp. 95–96',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n108',
    paragraphs: [
      'Most merciful God, who art the fountain of all grace, grant, we beseech thee, to the teachers in this school thy gifts of wisdom, gentleness, and patience. May they find their work a joy, and count all labour light that is undertaken out of love towards thee. Guard them from the temptation to a careless and half-hearted service. May a consciousness of the solemn responsibility which is theirs be always present with them. Bless their every word to the good of the pupils committed to their care; and may thy Holy Spirit so enforce the teaching given by them that, at the last, the reward which thou hast promised those who turn many to righteousness may be theirs. All which we ask through Jesus Christ our Saviour.',
    ],
    contemporary: [
      'Most merciful God, the fountain of all grace, grant, we pray, to the teachers in this school your gifts of wisdom, gentleness, and patience. May they find their work a joy, and count all labor light that is undertaken out of love for you. Guard them from the temptation to a careless and half-hearted service. May a consciousness of the solemn responsibility which is theirs be always present with them. Bless their every word to the good of the pupils committed to their care; and may your Holy Spirit so enforce the teaching given by them that, at the last, the reward which you have promised those who turn many to righteousness may be theirs. All this we ask through Jesus Christ our Savior.',
    ],
  },
  {
    uuid: 'b96a5e26-74ac-5d14-b8d1-e3832b6bbd23',
    section: 'The Church',
    title: 'For Retired Clergy',
    source: 'The Priest’s Prayer Book (1906), pp. 37–38',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n54',
    paragraphs: [
      'O Lord Jesu Christ, our great High Priest, eternal in the heavens, who art thyself the caller and sender of all priests who minister in thy holy Gospel on the earth; mercifully vouchsafe unto all who from any cause are withdrawn from active labour in that holy calling, that they may ever bear in mind the solemn vows that they have made unto thee; may abstain from all worldly and sinful acts, words, and deeds; and may still do thee true and laudable service in their several conditions, that they finally lose not the reward which thou hast promised to thy true and faithful servants; who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
    contemporary: [
      'O Lord Jesus Christ, our great High Priest, eternal in the heavens, you yourself are the caller and sender of all priests who minister in your holy Gospel on the earth: Mercifully grant to all who from any cause are withdrawn from active labor in that holy calling, that they may ever bear in mind the solemn vows that they have made to you; may abstain from all worldly and sinful acts, words, and deeds; and may still do you true and laudable service in their various conditions, that they may not finally lose the reward which you have promised to your true and faithful servants; for with the Father and the Holy Spirit you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: '40b2c612-c805-5f72-ad2a-2d3f4b4047da',
    section: 'The Church',
    title: 'For Benefactors',
    source: 'The Priest’s Prayer Book (1906), pp. 27–28',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n44',
    paragraphs: [
      'Hear us, O merciful and gracious God, beseeching thee for all thy faithful who have bestowed their alms upon us: regard not our sins, but their faith, who in the faith of thy Name have given to us of their temporal goods. Thou, O God, who requitest all good works, repay them much for little, and eternal promises for earthly gifts, O Saviour of the world, who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
    contemporary: [
      'Hear us, O merciful and gracious God, as we pray for all your faithful who have bestowed their alms upon us: Regard not our sins, but their faith, who in the faith of your Name have given to us of their temporal goods. O God, you requite all good works: repay them much for little, and eternal promises for earthly gifts, O Savior of the world; for with the Father and the Holy Spirit you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: '72d31f65-c887-5b18-b686-2a3787bd49d9',
    section: 'The Church',
    title: 'For Those Imprisoned for the Faith',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), p. 143',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n228',
    paragraphs: [
      'O Lord, grant, we beseech thee, the gladness of home to those who are far away, to captives liberty, and the opening of the prison to them that are in bondage for thy truth, that thy people may rejoice in the freedom which thy mercy vouchsafes, both in this world and in that which is to come; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Lord, grant, we pray, the gladness of home to those who are far away, liberty to captives, and the opening of the prison to those who are in bondage for your truth, that your people may rejoice in the freedom which your mercy grants, both in this world and in that which is to come; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'c08e1fe5-7836-5465-ac70-2b8c097c9b60',
    section: 'The Church',
    title: 'For Those Who Have Fallen Away',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), pp. 150–151',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n235',
    paragraphs: [
      'O Almighty God, who didst have mercy upon the race of man after the forfeiture of our original righteousness; Have mercy, according to the fulness of thy long-suffering, upon those who, having been once renewed by thy compassion, are yet again fallen by their own frailty. Let thy Spirit strive within them, and the remembrance of his former inspirations excite in them such hatred of their sin, and such vengeance against those earthly lusts by which they have been carried captive, that they may no longer hesitate to obey thy divine call, but may cast themselves upon thy mercy, and returning again with penitence to the embrace of thy love, may walk in the way of thy commandments; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Almighty God, you had mercy upon the human race after the forfeiture of our original righteousness: Have mercy, according to the fullness of your long-suffering, upon those who, having been once renewed by your compassion, have yet again fallen by their own frailty. Let your Spirit strive within them, and the remembrance of his former inspirations excite in them such hatred of their sin, and such vengeance against those earthly lusts by which they have been carried captive, that they may no longer hesitate to obey your divine call, but may cast themselves upon your mercy, and returning again with penitence to the embrace of your love, may walk in the way of your commandments; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '16bb192e-79e4-57a4-b4ce-2828475a8b2e',
    section: 'The Church',
    title: 'For Those Who Do Not Believe',
    source: 'The Priest’s Prayer Book (1906), p. 26',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n43',
    paragraphs: [
      'O Lord, Holy Father, Almighty and Everlasting God, we pray thee that thou wouldest make the path of thy truth and wisdom plain before those who wander uncertainly and doubtfully in the darkness of this world, that when the eyes of their hearts are opened, they may acknowledge thee One God, the Father in the Son, and the Son in the Father and the Holy Ghost, and may attain the reward of this confession in the world to come; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Lord, Holy Father, Almighty and Everlasting God, we pray you to make the path of your truth and wisdom plain before those who wander uncertainly and doubtfully in the darkness of this world, that when the eyes of their hearts are opened, they may acknowledge you, One God, the Father in the Son, and the Son in the Father and the Holy Spirit, and may attain the reward of this confession in the world to come; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'd2ea41ed-f11e-5ca6-b6f3-ad563cef838f',
    section: 'Creation',
    title: 'For All Living Things',
    source: 'Walter Rauschenbusch, For God and the People (1910), pp. 47–48',
    url: 'https://archive.org/details/forgodpeoplepray00raus/page/n52',
    paragraphs: [
      'O God, enlarge within us the sense of fellowship with all the living things, our little brothers, to whom thou hast given this earth as their home in common with us. We remember with shame that in the past we have exercised the high dominion of man with ruthless cruelty, so that the voice of the Earth, which should have gone up to thee in song, has been a groan of travail. May we realize that they live, not for us alone, but for themselves and for thee, and that they love the sweetness of life even as we, and serve thee in their place better than we in ours.',
    ],
    contemporary: [
      'O God, enlarge within us the sense of fellowship with all living things, our little brothers, to whom you have given this earth as their home in common with us. We remember with shame that in the past we have exercised our high dominion with ruthless cruelty, so that the voice of the Earth, which should have gone up to you in song, has been a groan of travail. May we realize that they live, not for us alone, but for themselves and for you, and that they love the sweetness of life even as we do, and serve you in their place better than we do in ours.',
    ],
  },
  {
    uuid: 'aa973980-a73d-5668-bea3-4999683d8b99',
    section: 'Creation',
    title: 'In Danger of Fire',
    source: 'Wilhelm Loehe, Seed-Grains of Prayer, pp. 333–334',
    url: 'https://archive.org/details/seedgrainsofpray00lh/page/n346',
    paragraphs: [
      'Lord God, gracious and full of mercy, longsuffering and full of goodness and faithfulness, with heartfelt sorrow and repentance we acknowledge that in thy sight we have richly deserved the now threatening danger of fire which can easily gain mastery and destroy everything, wiping us out as were Sodom and Gomorrha, and leaving us desolate as were Adama and Zeboim. Since thou, however, desirest not our destruction, but rather that sinners repent, and turn unto thee and live, we do heartily beseech thee graciously to turn away from us this well-merited punishment for our sins, together with all destructive winds and storms; remembering thy grace and mercy in the midst of thine anger, and command and say to this threatening fire, It is enough. We ask it for the sake of thy dear Son, who has released us from thy just wrath and punishment, bearing the guilt of our sins, suffering and paying the whole price thereof. Lord, hear us. Lord, have mercy. Lord, hear and act, and withhold not, for thine own sake, O Lord our God.',
    ],
    contemporary: [
      'Lord God, gracious and full of mercy, long-suffering and full of goodness and faithfulness, with heartfelt sorrow and repentance we acknowledge that in your sight we have richly deserved the now threatening danger of fire which can easily gain mastery and destroy everything, wiping us out like Sodom and Gomorrah, and leaving us desolate like Admah and Zeboiim. Since you, however, do not desire our destruction, but rather that sinners repent, and turn to you and live, we heartily pray you graciously to turn away from us this well-merited punishment for our sins, together with all destructive winds and storms; and remembering your grace and mercy in the midst of your anger, command and say to this threatening fire, “It is enough.” We ask it for the sake of your dear Son, who has released us from your just wrath and punishment, bearing the guilt of our sins, suffering and paying the whole price for them. Lord, hear us. Lord, have mercy. Lord, hear and act, and do not withhold, for your own sake, O Lord our God.',
    ],
  },
  {
    uuid: '4a8fc239-0c16-5d0d-9f24-5b499c09349b',
    section: 'Creation',
    title: 'In a Great Storm',
    source: 'Wilhelm Loehe, Seed-Grains of Prayer, pp. 336–337',
    url: 'https://archive.org/details/seedgrainsofpray00lh/page/n349',
    paragraphs: [
      'Almighty God, in whose hand and power are all things which are and move and have their being, thou hast caused the winds to come forth from their secret chambers, that they rush over the land with great destruction in their wake, and we, timid creatures, fear that thou hast given power to the destructive fiend of hell to carry out thy judgments upon our manifold sins and transgressions. O tarry, Lord God of mercy and grace! For the sake of the Mediator who is interceding for us, even Jesus Christ, forgive us our transgressions and let thy grace abound over thy justice. Let the terrible howling and storming of the winds be stilled, and fill our trembling hearts with the peace of thy Holy Spirit who shall dwell in us, and keep us in childlike fear and humble thanksgiving for evermore; for thine only Son, Jesus Christ’s sake.',
    ],
    contemporary: [
      'Almighty God, in whose hand and power are all things which are and move and have their being, you have caused the winds to come forth from their secret chambers, to rush over the land with great destruction in their wake, and we, timid creatures, fear that you have given power to the destructive fiend of hell to carry out your judgments upon our manifold sins and transgressions. O hold back, Lord God of mercy and grace! For the sake of the Mediator who is interceding for us, even Jesus Christ, forgive us our transgressions and let your grace abound over your justice. Let the terrible howling and storming of the winds be stilled, and fill our trembling hearts with the peace of your Holy Spirit, who shall dwell in us, and keep us in childlike fear and humble thanksgiving for evermore; for the sake of your only Son, Jesus Christ.',
    ],
  },
  {
    uuid: '56d69eb4-4577-5254-8f51-2ed08cc6021c',
    section: 'Creation',
    title: 'In a Thunderstorm',
    source: 'Wilhelm Loehe, Seed-Grains of Prayer, pp. 337–338',
    url: 'https://archive.org/details/seedgrainsofpray00lh/page/n350',
    paragraphs: [
      'Most mighty God, let all the mighty of the earth praise and worship thee, O God, for thou art Lord in the highest throne, and all are thy subjects. All things acknowledge thee as their creator, and tremble before thy divine majesty. Great mountains and the deeps fear thy wrath. The whole earth trembles. Oceans and seas flee from thy wrath.',
      'Most merciful God, preserve us from thine anger. Make thy face to shine upon us and be gracious unto us. Protect our bodies and lives, our house and our home from the threatenings of the storm, from its fiery flashings, from its thunders and from every destruction. Save also the fruits of the field from hail and tempest, from waters and from every harm. Holy Lord, save us from an evil death. May God, the Father who permitted his Son to suffer the pains of the cross in my stead, keep me. Jesus of Nazareth, King of the Jews, preserve me. Holy Ghost, who hast set me apart by thy baptism and the sign of the sacred cross, defend my soul that no evil befall me.',
    ],
    contemporary: [
      'Most mighty God, let all the mighty of the earth praise and worship you, O God, for you are Lord in the highest throne, and all are your subjects. All things acknowledge you as their creator, and tremble before your divine majesty. Great mountains and the deeps fear your wrath. The whole earth trembles. Oceans and seas flee from your wrath.',
      'Most merciful God, preserve us from your anger. Make your face to shine upon us and be gracious to us. Protect our bodies and lives, our house and our home from the threatenings of the storm, from its fiery flashings, from its thunders and from every destruction. Save also the fruits of the field from hail and tempest, from waters and from every harm. Holy Lord, save us from an evil death. May God, the Father who permitted his Son to suffer the pains of the cross in my stead, keep me. Jesus of Nazareth, King of the Jews, preserve me. Holy Spirit, who set me apart by your baptism and the sign of the sacred cross, defend my soul, that no evil may befall me.',
    ],
  },
  {
    uuid: '21839c81-0e0d-5ffb-9b53-12c2400f6853',
    section: 'Social Order',
    title: 'For Immigrants and Refugees',
    source: 'Walter Rauschenbusch, For God and the People (1910), pp. 59–60',
    url: 'https://archive.org/details/forgodpeoplepray00raus/page/n64',
    paragraphs: [
      'O thou great Champion of the outcast and the weak, we remember before thee the people of other nations who are coming to our land, seeking bread, a home, and a future. May we look with thy compassion upon those who have been drained and stunted by the poverty and oppression of centuries. In a nation dedicated to liberty may they not find the old oppression and a fiercer greed. May they never find that the arm of the law is but the arm of the strong. Help our whole people henceforth to keep in leash the cunning that would devour the simple. May they feel here the pure air of freedom and face the morning radiance of a joyous hope.',
    ],
    contemporary: [
      'O great Champion of the outcast and the weak, we remember before you the people of other nations who are coming to our land, seeking bread, a home, and a future. May we look with your compassion upon those who have been drained and stunted by the poverty and oppression of centuries. In a nation dedicated to liberty may they not find the old oppression and a fiercer greed. May they never find that the arm of the law is but the arm of the strong. Help our whole people henceforth to keep in check the cunning that would devour the simple. May they feel here the pure air of freedom and face the morning radiance of a joyous hope.',
    ],
  },
  {
    uuid: '18049b8e-d45d-5884-9367-913caf4a278c',
    section: 'Social Order',
    title: 'For Schoolchildren',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), p. 133',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n218',
    paragraphs: [
      'O Lord Jesus Christ, who wast subject to thine earthly superiors as a boy upon the earth; Have mercy upon all who are now at school, and prepare them for the work to which thou art purposing to call them. Grant that the temptations of youth may not destroy the hopes of their mature life. Make them humble and loving, teachable and diligent. Deliver them from all irreverence and hardness of heart; from anger and intemperance; from impurity, whether of mind or body; from dishonesty and falsehood; from sloth and fastidiousness; and from covetousness and discontent. Give them grace to set a bridle upon their fleshly desires, that they may be kept free from the bitterness of indulged sin, and serving thee in this world, may receive in the world to come the blessings of the pure in heart, beholding thee with a perfect contemplation in the glory of the Father.',
    ],
    contemporary: [
      'O Lord Jesus Christ, you were subject to your earthly superiors as a boy upon the earth: Have mercy upon all who are now at school, and prepare them for the work to which you intend to call them. Grant that the temptations of youth may not destroy the hopes of their mature life. Make them humble and loving, teachable and diligent. Deliver them from all irreverence and hardness of heart; from anger and intemperance; from impurity, whether of mind or body; from dishonesty and falsehood; from sloth and fastidiousness; and from covetousness and discontent. Give them grace to set a bridle upon their fleshly desires, that they may be kept free from the bitterness of indulged sin, and serving you in this world, may receive in the world to come the blessings of the pure in heart, beholding you with a perfect contemplation in the glory of the Father.',
    ],
  },
  {
    uuid: 'd712f623-0842-5ef9-b331-97cf044ca231',
    section: 'Social Order',
    title: 'For Those on Holiday',
    source:
      'A Chain of Prayer Across the Ages, ed. Selina Fitzherbert Fox (1913), p. 206',
    url: 'https://archive.org/details/chainofprayeracr00foxsuoft/page/n227',
    paragraphs: [
      'O Lord, be with those who at this season will be taking needful rest and change from daily toil. Let thy presence brighten their holiday. May sin have no power to spoil enjoyment, and grant to them on their return renewed strength in body and mind for life’s daily duties; for the sake of Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Lord, be with those who at this season will be taking needful rest and change from daily toil. Let your presence brighten their holiday. May sin have no power to spoil enjoyment, and grant to them on their return renewed strength in body and mind for life’s daily duties; for the sake of Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'e0ebeb84-773e-5045-a5be-c9285132f159',
    section: 'Social Order',
    title: 'For Those for Whom We Work',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), p. 77',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n162',
    paragraphs: [
      'Grant, O Lord, that those for whom I work in the way of the world may be united with me in the way of truth, by a mutual remembrance in prayer to the furtherance of our common salvation; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Grant, O Lord, that those for whom I work in the way of the world may be united with me in the way of truth, by a mutual remembrance in prayer to the furtherance of our common salvation; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '56074d6b-e2e3-5a83-9455-7e5d1d7f5666',
    section: 'Personal Devotion',
    title: 'For Firmness in the Truth',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n263',
    paragraphs: [
      'O almighty God, who hast instructed thy holy Church with the heavenly doctrine of thy Evangelist Saint Mark: Give us grace, that, being not like children carried away with every blast of vain doctrine, we may be established in the truth of thy holy Gospel; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O almighty God, you have instructed your holy Church with the heavenly doctrine of your Evangelist Saint Mark: Give us grace, that, not being like children carried away with every blast of vain doctrine, we may be established in the truth of your holy Gospel; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'b3f96c01-2fed-5bf9-b149-51ab983a3517',
    section: 'Personal Devotion',
    title: 'For Readiness to Follow Christ',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n275',
    paragraphs: [
      'Grant, O merciful God, that as thine holy Apostle Saint James, leaving his father and all that he had, without delay was obedient unto the calling of thy Son Jesus Christ, and followed him; so we, forsaking all worldly and carnal affections, may be evermore ready to follow thy holy commandments; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Grant, O merciful God, that as your holy Apostle Saint James, leaving his father and all that he had, without delay was obedient to the calling of your Son Jesus Christ, and followed him; so we, forsaking all worldly and carnal affections, may be evermore ready to follow your holy commandments; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '73e75e32-8df8-5391-bc2e-8bcae1f20209',
    section: 'Personal Devotion',
    title: 'Against Worldly and Carnal Lusts',
    source: 'The Book of Common Prayer (1662)',
    url: 'https://archive.org/details/bookofcommonpray0churuoft/page/n106',
    paragraphs: [
      'Almighty God, who madest thy blessed Son to be circumcised, and obedient to the law for man: Grant us the true circumcision of the Spirit; that, our hearts, and all our members, being mortified from all worldly and carnal lusts, we may in all things obey thy blessed will; through the same thy Son Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty God, you made your blessed Son to be circumcised, and obedient to the law for our sake: Grant us the true circumcision of the Spirit; that, our hearts, and all our members, being mortified from all worldly and carnal lusts, we may in all things obey your blessed will; through your Son Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'ac78ad28-4d01-55cd-826c-0b5f761d4a02',
    section: 'Personal Devotion',
    title: 'For Patience Under Injury',
    source: 'The Primer (1553), p. 470',
    url: 'https://archive.org/details/twoliturgiesad1500chur/page/n495',
    paragraphs: [
      'When thou livedst in this world, O Lord Christ, thou shewedst thyself a mere mirror of perfect patience, suffering quietly not only the spiteful words, but also cruel deeds of thy most cruel enemies, forgiving them and praying for them, which most tyrantlike handled thee. Give me grace, O most meek and loving Lamb of God, to follow this thy patience, quietly to bear the slanderous words of mine adversaries, patiently to suffer the cruel deeds of mine enemies, to forgive them, to pray for them, yea, to do good for them, and by no means to go about once to avenge myself, but rather give place unto wrath, seeing that vengeance is thine, and thou wilt reward; seeing also that thou helpest them to their right that suffer wrong; that I thus patiently suffering all evils may afterward reign with thee in glory.',
    ],
    contemporary: [
      'When you lived in this world, O Lord Christ, you showed yourself a true mirror of perfect patience, suffering quietly not only the spiteful words, but also the cruel deeds of your most cruel enemies, forgiving them and praying for them, who most tyrannically handled you. Give me grace, O most meek and loving Lamb of God, to follow this your patience, quietly to bear the slanderous words of my adversaries, patiently to suffer the cruel deeds of my enemies, to forgive them, to pray for them, yes, to do good for them, and by no means to go about once to avenge myself, but rather to give place to wrath, seeing that vengeance is yours, and you will repay; seeing also that you help to their right those who suffer wrong; that I, thus patiently suffering all evils, may afterward reign with you in glory.',
    ],
  },
  {
    uuid: '2e8e5296-8fd8-5f7d-8ce8-10609b2ea5f7',
    section: 'Personal Devotion',
    title: 'For a Forgiving Spirit',
    source: 'R. M. Benson, A Manual of Intercessory Prayer (1889), pp. 175–176',
    url: 'https://archive.org/details/manualofinterces00bensuoft/page/n260',
    paragraphs: [
      'O Almighty and merciful God, bring home to all of our consciences so true a sense of sin, that knowing ourselves to have no claim upon thy consideration, we may always accept the wrongs done to us by our fellow-creatures as part of the discipline of thy just providence; and to those who are tempted by an unforgiving spirit show thy mercy, that, being transformed by the power of thy love, they may be approved of thee in the day when thy justice shall be manifested; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Almighty and merciful God, bring home to all of our consciences so true a sense of sin, that knowing ourselves to have no claim upon your consideration, we may always accept the wrongs done to us by our fellow creatures as part of the discipline of your just providence; and to those who are tempted by an unforgiving spirit show your mercy, that, being transformed by the power of your love, they may be approved by you in the day when your justice shall be manifested; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'c4f35ca8-6ee4-5f42-920a-cea7eab786a3',
    section: 'Personal Devotion',
    title: 'For Those Whom I Have Injured',
    source: 'Sursum Corda: A Handbook of Intercession and Thanksgiving, p. 319',
    url: 'https://archive.org/details/sursumcordhandbo00freruoft/page/n330',
    paragraphs: [
      'O Lord God Almighty and all-merciful, cleanse those whom I have defiled, heal those whom I have wounded, strengthen those whom I have enfeebled, set right those whom I have misled, recall to thyself those whom I have alienated from thee. I pray thee save these sinners, save all sinners, and amongst all sinners save me the sinner, for Jesus’ sake, the Friend of sinners.',
    ],
    contemporary: [
      'O Lord God Almighty and all-merciful, cleanse those whom I have defiled, heal those whom I have wounded, strengthen those whom I have enfeebled, set right those whom I have misled, recall to yourself those whom I have alienated from you. I pray you, save these sinners, save all sinners, and among all sinners save me, the sinner, for the sake of Jesus, the Friend of sinners.',
    ],
  },
  {
    uuid: 'f73a219e-653a-5f9f-8ed9-fde94f5501ad',
    section: 'Personal Devotion',
    title: 'For Those Who Have Done Me Good',
    source: 'Sursum Corda: A Handbook of Intercession and Thanksgiving, p. 319',
    url: 'https://archive.org/details/sursumcordhandbo00freruoft/page/n330',
    paragraphs: [
      'O Lord Jesus, who knowest them that are thine when thou rewardest thy servants the prophets, remember, I beseech thee, for good, those who have taught me, rebuked me, counselled me, guided me: and in that day show them mercy.',
      'When thou rewardest the Saints, remember, I beseech thee, for good, those who have surrounded me with holy influences, borne with me, forgiven me, sacrificed themselves for me, loved me: and in that day show them mercy.',
      'When thou rewardest the great that fear thy name, remember, I beseech thee, for good, those who have been my patterns of any virtue or grace, of repentance, acknowledgement of offences, begging of pardon, obedience, patience, perseverance: and in that day show them mercy.',
      'When thou rewardest the small that fear thy name, remember, I beseech thee, for good, ignorant disciples, halting followers, weak cross-bearers, the kneelers on feeble knees, the faint believers who faint not utterly: and in that day show them mercy.',
      'Nor forget any, nor forget me: but in that day show us mercy.',
    ],
    contemporary: [
      'O Lord Jesus, you know those who are yours: When you reward your servants the prophets, remember, I pray, for good, those who have taught me, rebuked me, counseled me, guided me; and in that day show them mercy.',
      'When you reward the Saints, remember, I pray, for good, those who have surrounded me with holy influences, borne with me, forgiven me, sacrificed themselves for me, loved me; and in that day show them mercy.',
      'When you reward the great who fear your Name, remember, I pray, for good, those who have been my patterns of any virtue or grace, of repentance, acknowledgment of offenses, begging of pardon, obedience, patience, perseverance; and in that day show them mercy.',
      'When you reward the small who fear your Name, remember, I pray, for good, ignorant disciples, halting followers, weak cross-bearers, the kneelers on feeble knees, the faint believers who do not faint utterly; and in that day show them mercy.',
      'Nor forget any, nor forget me; but in that day show us mercy.',
    ],
  },
  {
    uuid: 'e6604a6d-9b0b-5b20-beda-d8d7afe2557e',
    section: 'Personal Devotion',
    title: 'For Purity',
    source: 'A Book of Offices and Prayers (1927), p. 145',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n158',
    paragraphs: [
      'O God, who art of purer eyes than to behold iniquity; Mercifully grant unto us such a sense of sin that we may receive cleansing, and such cleansing that we may be made pure in heart, and may see thee for evermore; through our Saviour Jesus Christ.',
    ],
    contemporary: [
      'O God, your eyes are too pure to behold iniquity: Mercifully grant us such a sense of sin that we may receive cleansing, and such cleansing that we may be made pure in heart, and may see you for evermore; through our Savior Jesus Christ.',
    ],
  },
  {
    uuid: 'a04b4263-fc27-5c97-a3e7-8280d9ca7b01',
    section: 'Personal Devotion',
    title: 'Against Sloth',
    source: 'The Priest’s Prayer Book (1906), p. 132',
    url: 'https://archive.org/details/priestsprayerbo00littuoft/page/n149',
    paragraphs: [
      'O Lord Jesu Christ, who hast said, My Father worketh hitherto, and I work; grant us, we beseech thee, such zeal in thy service, that we may never be weary in well doing, but may labour steadfastly unto the end; through thy mercy, who livest and reignest with the Father and the Holy Ghost, one God, world without end.',
    ],
    contemporary: [
      'O Lord Jesus Christ, you said, “My Father is working until now, and I am working”: Grant us, we pray, such zeal in your service, that we may never be weary in doing good, but may labor steadfastly to the end; through your mercy, for with the Father and the Holy Spirit you live and reign, one God, world without end.',
    ],
  },
  {
    uuid: 'e3cc6ae6-54f1-5f15-966f-cf2fd22e8bbf',
    section: 'Personal Devotion',
    title: 'For Temperance',
    source: 'The Book of Common Worship (1906), p. 147',
    url: 'https://archive.org/details/bookofcommonwor00pres/page/n162',
    paragraphs: [
      'Almighty God, gracious Father of men and angels, who openest thine hand and fillest all things with plenty; Teach us to use the gifts of thy providence soberly and temperately, that our temptations may not be too strong for us, nor our affections sensual and unholy. Grant, O Lord, that the blessings which thou givest us may neither minister to sin nor to sickness, but to health and holiness and thanksgiving; that in the strength of thy provision we may faithfully and diligently serve thee, may worthily feast at thy Table here, and be accounted worthy to sit down at thy Table hereafter; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty God, gracious Father of men and angels, you open your hand and fill all things with plenty: Teach us to use the gifts of your providence soberly and temperately, that our temptations may not be too strong for us, nor our affections sensual and unholy. Grant, O Lord, that the blessings which you give us may minister neither to sin nor to sickness, but to health and holiness and thanksgiving; that in the strength of your provision we may faithfully and diligently serve you, may worthily feast at your Table here, and be accounted worthy to sit down at your Table hereafter; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '4c99f6ea-46cc-51b7-b9d7-b72bbb419195',
    section: 'Personal Devotion',
    title: 'When Growing Old',
    source: 'A Book of Offices and Prayers (1927), p. 165',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n178',
    paragraphs: [
      'O God our heavenly Father, whose gift is length of days; Help us to make the noblest use of mind and body in our advancing years. According to our strength apportion thou our work. As thou hast pardoned our transgressions, sift the ingatherings of our memory that evil may grow dim and good may shine forth clearly. We bless thee for thy gifts, and especially for thy presence and the love of friends in heaven and earth. Grant us new ties of friendship, new opportunities of service, joy in the growth and happiness of children, sympathy with those who bear the burdens of the world, clear thought and quiet faith.',
      'Teach us to bear infirmities with cheerful patience. Keep us from narrow pride in out-grown ways, blind eyes that will not see the good of change, impatient judgments of the methods and experiments of others. Let thy peace rule our spirits through all the trial of our waning powers. Take from us all fear of death, and all despair or undue love of life, that with glad hearts at rest in thee we may await thy will concerning us; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God our heavenly Father, whose gift is length of days: Help us to make the noblest use of mind and body in our advancing years. According to our strength apportion our work. As you have pardoned our transgressions, sift the ingatherings of our memory, that evil may grow dim and good may shine forth clearly. We bless you for your gifts, and especially for your presence and the love of friends in heaven and on earth. Grant us new ties of friendship, new opportunities of service, joy in the growth and happiness of children, sympathy with those who bear the burdens of the world, clear thought and quiet faith.',
      'Teach us to bear infirmities with cheerful patience. Keep us from narrow pride in outgrown ways, blind eyes that will not see the good of change, impatient judgments of the methods and experiments of others. Let your peace rule our spirits through all the trial of our waning powers. Take from us all fear of death, and all despair or undue love of life, that with glad hearts at rest in you we may await your will concerning us; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'dc8ba13c-59c3-5944-bca3-6cf24f06fc97',
    section: 'Personal Devotion',
    title: 'At the Beginning of a Year',
    source: 'Samuel Johnson, Prayers and Meditations, p. 101',
    url: 'https://archive.org/details/prayersmeditatio01john/page/n120',
    paragraphs: [
      'Almighty God, merciful Father, who hast permitted me to see the beginning of another year, grant that the time which thou shalt yet afford me may be spent to thy glory, and the salvation of my own soul. Strengthen all good resolutions, and take not from me thy Holy Spirit, but have mercy upon me, and shed thy blessing both on my soul and body, for the sake of Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty God, merciful Father, you have permitted me to see the beginning of another year: Grant that the time which you shall yet afford me may be spent to your glory, and the salvation of my own soul. Strengthen all good resolutions, and do not take from me your Holy Spirit, but have mercy upon me, and shed your blessing both on my soul and body, for the sake of Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'dd71a211-bd22-5c90-9c07-acd2eff73da4',
    section: 'Personal Devotion',
    title: 'For the Choice of a Calling',
    source: 'A Treasury of Devotion, ed. T. T. Carter, p. 33',
    url: 'https://archive.org/details/treasuryofdevoti00hoskuoft/page/n48',
    paragraphs: [
      'O Jesus, eternal Wisdom, and most mighty Counsellor, grant me the light of thy Holy Spirit, that I may know what thou wouldest have me do; I offer myself entirely to thee, do with me what seemeth good in thy sight: not my will but thine be done. Correct whatsoever thou seest amiss in me, strengthen my weak resolutions, restrain my wayward desires: remove all hindrances to the fulfilment of thy will, and give me grace so to follow the leadings of thy providence, that my life may be spent to thy honour and glory, in whatsoever way it pleases thee; who livest and reignest God for ever and ever.',
    ],
    contemporary: [
      'O Jesus, eternal Wisdom and most mighty Counselor, grant me the light of your Holy Spirit, that I may know what you would have me do. I offer myself entirely to you; do with me what seems good in your sight: not my will but yours be done. Correct whatever you see amiss in me, strengthen my weak resolutions, restrain my wayward desires; remove all hindrances to the fulfillment of your will, and give me grace so to follow the leadings of your providence, that my life may be spent to your honor and glory, in whatever way it pleases you; for you live and reign, God for ever and ever.',
    ],
  },
  {
    uuid: '482faba8-c366-5dc5-8ba7-8fafbd0c2bbe',
    section: 'Family and Personal Life (Throughout the Day)',
    title: 'Before Beginning a Work',
    source: 'A Treasury of Devotion, ed. T. T. Carter, p. 32',
    url: 'https://archive.org/details/treasuryofdevoti00hoskuoft/page/n47',
    paragraphs: [
      'O God, who knowest that we are not sufficient of ourselves to think anything as of ourselves, but that all our sufficiency is of thee, assist us with thy grace in this work which we are about to undertake, direct us in it by thy wisdom, support us by thy power, that, doing our duty diligently, we may bring it to a good end, so that it may be profitable to our souls, and tend to the greater glory of thy Name; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God, you know that we are not sufficient of ourselves to think anything as of ourselves, but that all our sufficiency is from you: Assist us with your grace in this work which we are about to undertake, direct us in it by your wisdom, support us by your power, that, doing our duty diligently, we may bring it to a good end, so that it may be profitable to our souls, and tend to the greater glory of your Name; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'f1e333e1-936e-59f3-84f9-4017b5adeb20',
    section: 'Family and Personal Life (Throughout the Day)',
    title: 'Before Teaching',
    source: 'A Treasury of Devotion, ed. T. T. Carter, p. 33',
    url: 'https://archive.org/details/treasuryofdevoti00hoskuoft/page/n48',
    paragraphs: [
      'O ineffable Creator, my Lord, and my God, who art the true Fountain and one essential Principle of light and wisdom, deign to shed the brightness of thy light on the darkness of my understanding. O thou, who madest eloquent the tongues of the speechless, instruct my tongue and pour forth on my lips the grace of thy blessing. Grant to me readiness and acuteness in understanding what I am about to teach, and power, clearness, and ease in expressing it. Give me, I pray thee, the help of thy grace, that I may please thee in this that I would do for thy honour and glory; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O ineffable Creator, my Lord and my God, you are the true Fountain and one essential Principle of light and wisdom: Be pleased to shed the brightness of your light on the darkness of my understanding. You made eloquent the tongues of the speechless: instruct my tongue and pour forth on my lips the grace of your blessing. Grant to me readiness and acuteness in understanding what I am about to teach, and power, clearness, and ease in expressing it. Give me, I pray, the help of your grace, that I may please you in this that I would do for your honor and glory; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'dec9fa67-e3f4-5974-a4e0-966e5af3b033',
    section: 'Family and Personal Life (Throughout the Day)',
    title: 'Before a Journey',
    source: 'A Treasury of Devotion, ed. T. T. Carter, p. 32',
    url: 'https://archive.org/details/treasuryofdevoti00hoskuoft/page/n47',
    paragraphs: [
      'O God, who didst cause the children of Israel to pass with dry feet through the midst of the sea, and who, by the guidance of a star, didst show to the three Wise Men the way that led to thyself: grant to us, we beseech thee, a prosperous journey and a peaceful time; that, accompanied by thy holy Angels, we may arrive safely at the place whither we are going, and finally, through thy mercy, enter the haven of eternal rest.',
    ],
    contemporary: [
      'O God, you caused the children of Israel to pass with dry feet through the midst of the sea, and, by the guidance of a star, you showed to the three Wise Men the way that led to you: Grant to us, we pray, a prosperous journey and a peaceful time; that, accompanied by your holy Angels, we may arrive safely at the place to which we are going, and finally, through your mercy, enter the haven of eternal rest.',
    ],
  },
  {
    uuid: 'c4868073-5cb2-54f1-933a-65b5dbc27805',
    section: 'Thanksgivings',
    title: 'For a Prayer Granted',
    source: 'The Book of Common Worship (1906), p. 142',
    url: 'https://archive.org/details/bookofcommonwor00pres/page/n157',
    paragraphs: [
      'Our heavenly Father, who hast mercifully inclined thine ear unto our supplications, and granted our heart’s desire; Let this new proof and token of thy favour, we beseech thee, more closely bind our hearts to thee in grateful love; that the blessing which thou hast bestowed may never be turned from the good purpose of thy giving; that the lives to which thou hast been gracious may be consecrated to thy glory; and that our thankfulness may not be in word only, but in deed and in truth; through our Lord Jesus Christ.',
    ],
    contemporary: [
      'Our heavenly Father, you have mercifully inclined your ear to our supplications, and granted our heart’s desire: Let this new proof and token of your favor, we pray, more closely bind our hearts to you in grateful love; that the blessing which you have bestowed may never be turned from the good purpose of your giving; that the lives to which you have been gracious may be consecrated to your glory; and that our thankfulness may not be in word only, but in deed and in truth; through our Lord Jesus Christ.',
    ],
  },
  {
    uuid: 'c7658a5a-7fc9-50c1-9c54-121328f04f03',
    section: 'Thanksgivings',
    title: 'For a Family Reunion',
    source: 'Walter Rauschenbusch, For God and the People (1910), p. 41',
    url: 'https://archive.org/details/forgodpeoplepray00raus/page/n46',
    paragraphs: [
      'O Lord, our hearts are full of gratitude and praise, for after the long days of separation thou hast brought us together again to look into the dear faces and read their love as of old. As the happy memories of the years when we were young together rise up to cheer us, may we feel anew how closely our lives were wrought into one another in their early making, and what a treasure we have had in our home. Whatever new friendships we may form, grant that the old loves may abide to the end and grow ever sweeter with the ripening years.',
    ],
    contemporary: [
      'O Lord, our hearts are full of gratitude and praise, for after the long days of separation you have brought us together again to look into the dear faces and read their love as of old. As the happy memories of the years when we were young together rise up to cheer us, may we feel anew how closely our lives were woven into one another in their early making, and what a treasure we have had in our home. Whatever new friendships we may form, grant that the old loves may abide to the end and grow ever sweeter with the ripening years.',
    ],
  },
  {
    uuid: '510df9ef-ebbe-51e8-bd8f-d27682f72fe0',
    section: 'Thanksgivings',
    title: 'For Our Mothers',
    source: 'Walter Rauschenbusch, For God and the People (1910), p. 85',
    url: 'https://archive.org/details/forgodpeoplepray00raus/page/n90',
    paragraphs: [
      'O God, we offer thee praise and benediction for the sweet ministries of motherhood in human life. We bless thee for our own dear mothers who built up our lives by theirs; who bore us in travail and loved us the more for the pain we gave; who nourished us at their breast and hushed us to sleep in the warm security of their arms. We thank thee for their tireless love, for their voiceless prayers, for the agony with which they followed us through our sins and won us back, for the Christly power of sacrifice and redemption in mother-love. We pray thee to forgive us if in thoughtless selfishness we have taken their love as our due without giving the tenderness which they craved as their sole reward. And if the great treasure of a mother’s life is still spared to us, may we do for her feebleness what she did for ours.',
    ],
    contemporary: [
      'O God, we offer you praise and blessing for the sweet ministries of motherhood in human life. We bless you for our own dear mothers who built up our lives by theirs; who bore us in travail and loved us the more for the pain we gave; who nourished us at their breast and hushed us to sleep in the warm security of their arms. We thank you for their tireless love, for their voiceless prayers, for the agony with which they followed us through our sins and won us back, for the Christly power of sacrifice and redemption in mother-love. We pray you to forgive us if in thoughtless selfishness we have taken their love as our due without giving the tenderness which they craved as their sole reward. And if the great treasure of a mother’s life is still spared to us, may we do for her feebleness what she did for ours.',
    ],
  },
  {
    uuid: '44557fe2-6343-5107-8602-d79aef7647c9',
    section: 'Thanksgivings',
    title: 'For Victory over a Bad Habit',
    source: 'Samuel McComb, A Book of Prayers (1912), pp. 215–216',
    url: 'https://archive.org/details/bookofprayersfor00mcco/page/n232',
    paragraphs: [
      'O thou, who proclaimest liberty to the captives, and the opening of the prisons to them that are bound; we rejoice that thou hast brought the soul of this thy servant out of prison that <em>he</em> might praise thy Name. Thou didst inspire <em>him</em> with pure desires. Thou didst rouse <em>him</em> again and again from despair and didst sustain <em>him</em> in the fight for freedom. And now we bless thee that thou hast crowned <em>his</em> efforts with success. Abide with <em>him</em> and in <em>him</em> that henceforth <em>he</em> may bear the fruits of good living. So fill <em>him</em> with love and holiness, with courage and trust, that through all the coming days temptation will lose its power. Let the dead past bury its dead. Go with <em>him</em> into the new world of joy and peace and health. Inspire <em>him</em> with the resolve to do something for thy sake, to tell another imprisoned soul what great things thou hast done that, if it please thee, <em>he</em> may have a double joy. Hear our thanksgiving and bless us through Jesus Christ, our Lord.',
    ],
    contemporary: [
      'O Lord, you proclaim liberty to the captives, and the opening of the prisons to those who are bound: We rejoice that you have brought the soul of this your servant out of prison that <em>he</em> might praise your Name. You inspired <em>him</em> with pure desires. You roused <em>him</em> again and again from despair and sustained <em>him</em> in the fight for freedom. And now we bless you that you have crowned <em>his</em> efforts with success. Abide with <em>him</em> and in <em>him</em> that henceforth <em>he</em> may bear the fruits of good living. So fill <em>him</em> with love and holiness, with courage and trust, that through all the coming days temptation will lose its power. Let the dead past bury its dead. Go with <em>him</em> into the new world of joy and peace and health. Inspire <em>him</em> with the resolve to do something for your sake, to tell another imprisoned soul what great things you have done that, if it please you, <em>he</em> may have a double joy. Hear our thanksgiving and bless us through Jesus Christ, our Lord.',
    ],
  },
  {
    uuid: 'd62fbab0-2fdd-5644-b9e6-a1b93dc191b3',
    section: 'The Nation',
    title: 'For Those Who Are to Vote',
    source: 'A Book of Offices and Prayers (1927), p. 150',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n163',
    paragraphs: [
      'Almighty God, the fountain of all wisdom, who alone canst teach the minds of men and incline their wills to do thy pleasure; We beseech thee at this time so to dispose the hearts of thy people that they may make choice of fit persons to serve in the great offices of the State. Grant them grace seriously to consider the trust committed unto them, and to discharge it faithfully with an honest and good conscience as in thy sight. Endue them with such a spirit of discernment, and such integrity of purpose, that they may choose wise, upright and religious men, who, walking in thy faith and fear, with a single eye to thy glory, may study to uphold our laws, and to maintain the safety, honour and welfare of our people. These and all other mercies, we humbly beg in the name and through the merits of Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty God, the fountain of all wisdom, you alone can teach the minds of your people and incline their wills to do your pleasure: At this time so dispose the hearts of your people that they may make choice of fit persons to serve in the great offices of the State. Grant them grace seriously to consider the trust committed to them, and to discharge it faithfully with an honest and good conscience as in your sight. Endue them with such a spirit of discernment, and such integrity of purpose, that they may choose wise, upright, and religious leaders, who, walking in your faith and fear, with a single eye to your glory, may strive to uphold our laws, and to maintain the safety, honor, and welfare of our people. These and all other mercies we humbly ask in the Name and through the merits of Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'b8123c6b-07bd-5a14-89c2-b7820449d55c',
    section: 'The Nation',
    title: 'For a Faithful Choice at an Election',
    source:
      'A Chain of Prayer Across the Ages, ed. Selina Fitzherbert Fox (1913), p. 199',
    url: 'https://archive.org/details/chainofprayeracr00foxsuoft/page/n220',
    paragraphs: [
      'Govern, O Lord, the minds of all who are called to choose faithful men into the Great Council of the Nation; that, considering their sacred trust and the great issues thereof, they may exercise the same in all godliness and honesty; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Govern, O Lord, the minds of all who are called to choose faithful persons for the Great Council of the Nation; that, considering their sacred trust and the great issues that depend on it, they may exercise it in all godliness and honesty; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'ba591bcc-4d4b-53a8-bacc-eed72eacdb42',
    section: 'The Nation',
    title: 'Before a General Election',
    source:
      'A Chain of Prayer Across the Ages, ed. Selina Fitzherbert Fox (1913), p. 199',
    url: 'https://archive.org/details/chainofprayeracr00foxsuoft/page/n220',
    paragraphs: [
      'Almighty Lord and heavenly Father, we beseech thee to guide and govern the minds of thy people in wisdom, sincerity and judgment, that they being called to elect just legislators and faithful counsellors, on behalf of all conditions of men in many nations, they may understand both the sacredness of the trust which thy providence commits to each of them, and also the greatness of the interests which thereon depend for thy world and Church, for virtue and thy true religion. To thee, O Lord, we commend this whole land, for which thou hast done so great things of old. Abolish all mean desire and unworthy motive, let none be deceived through wilfulness or vain words. Cleanse all thoughts, uplift all minds, enable them to consider all things diligently, and in singleness of heart to fulfil thy will; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty Lord and heavenly Father, guide and govern the minds of your people in wisdom, sincerity, and judgment, that, being called to elect just legislators and faithful counselors, on behalf of all sorts and conditions of people in many nations, they may understand both the sacredness of the trust which your providence commits to each of them, and also the greatness of the interests which depend on it for your world and Church, for virtue and your true religion. To you, O Lord, we commend this whole land, for which you have done such great things of old. Abolish all mean desire and unworthy motive; let none be deceived through willfulness or vain words. Cleanse all thoughts, uplift all minds, enable them to consider all things diligently, and in singleness of heart to fulfill your will; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '8f13ba21-488f-5491-bc9a-a558742912e9',
    section: 'The Nation',
    title: 'For Those Whom the People Elect',
    source: 'A Book of Offices and Prayers (1927), p. 151',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n164',
    paragraphs: [
      'God of all power and might, the Maker and Ruler of men; We commend our nation to the guidance of thy wisdom, to the keeping of thy love. May the rulers whom thy people choose to serve them, serve thee in honesty of purpose and uprightness of life. May they never forget their answerableness to the people whom they serve and to that people’s God. Deliver them from the love of power and from motives of personal gain; from considerations of men or money in place of the demands of truth and justice; and from losing patriotism in partisanship. Bless them in their ministry with an ever larger vision of truth, an ever deeper sense of the demands of righteousness; that through their faithfulness the life of our people may be guided by wise policies, and lifted to higher ideals and nobler achievements; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'God of all power and might, the Maker and Ruler of all people: We commend our nation to the guidance of your wisdom, to the keeping of your love. May the rulers whom your people choose to serve them, serve you in honesty of purpose and uprightness of life. May they never forget that they must answer to the people whom they serve and to that people’s God. Deliver them from the love of power and from motives of personal gain; from considerations of persons or money in place of the demands of truth and justice; and from losing patriotism in partisanship. Bless them in their ministry with an ever larger vision of truth, an ever deeper sense of the demands of righteousness; that through their faithfulness the life of our people may be guided by wise policies, and lifted to higher ideals and nobler achievements; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'b48de283-3ec5-5212-b6ee-1fdfc9ae92e9',
    section: 'The Nation',
    title: 'For Politicians',
    source: 'Prayers for the City of God, ed. G. C. Binyon (1927), p. 172',
    url: 'https://archive.org/details/prayersforcityof00biny/page/n185',
    paragraphs: [
      'Raise up, O God, politicians who will fear thee, and thee alone, and will thy will and work thy work, fearless and faithful unto death, in the name of Jesus Christ.',
    ],
    contemporary: [
      'Raise up, O God, politicians who will fear you, and you alone, and will do your will and work your work, fearless and faithful even to death, in the Name of Jesus Christ.',
    ],
  },
  {
    uuid: '0bb5b990-56d6-52e0-ae98-9745d1592946',
    section: 'The Nation',
    title: 'For One Entering upon High Office',
    source:
      'A Chain of Prayer Across the Ages, ed. Selina Fitzherbert Fox (1913), p. 199',
    url: 'https://archive.org/details/chainofprayeracr00foxsuoft/page/n220',
    paragraphs: [
      'Almighty God, who rulest in the affairs of men, and givest power to whomsoever thou wilt, grant that those who are appointed to any high office, whether in Church or State, may with such purity of faith and singleness of intention devote themselves to thy glory, that they may prosper in the work entrusted to them, and while they adorn by their own conversation the doctrine of our Saviour Jesus Christ, they may win others to the love of thy most holy Name and the exercise of thy holy religion; through the same Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty God, you rule in the affairs of mankind, and give power to whomever you will: Grant that those who are appointed to any high office, whether in Church or State, may with such purity of faith and singleness of intention devote themselves to your glory, that they may prosper in the work entrusted to them; and that, while they adorn by their own manner of life the doctrine of our Savior Jesus Christ, they may win others to the love of your most holy Name and the exercise of your holy religion; through the same Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'dc2666f2-79ee-58e7-96a4-6798c958c285',
    section: 'The Nation',
    title: 'For Courage in Public Office',
    source: 'Prayers for the City of God, ed. G. C. Binyon (1927), pp. 147–148',
    url: 'https://archive.org/details/prayersforcityof00biny/page/n160',
    paragraphs: [
      'O Lord God of hosts, who didst give grace to thy servant George to lay aside the fear of man and to confess thee even unto death; Grant that we, and all our countrymen who bear office in the world, may think lightly of earthly place and honour, and seek rather to please the Captain of our salvation, who hath chosen us to be his soldiers; to whom with thee and the Holy Ghost be thanks and praise from all the armies of thy saints now and for evermore.',
    ],
    contemporary: [
      'O Lord God of hosts, you gave grace to your servant George to lay aside the fear of man and to confess you even to death: Grant that we, and all our fellow citizens who bear office in the world, may think lightly of earthly place and honor, and seek rather to please the Captain of our salvation, who has chosen us to be his soldiers; to whom with you and the Holy Spirit be thanks and praise from all the armies of your saints, now and for evermore.',
    ],
  },
  {
    uuid: '4e5af44c-85d8-5d21-855e-2a547b534152',
    section: 'The Nation (Specific to the United States or Mexico)',
    title: 'For Congress in Session',
    source: 'The Book of Common Prayer (1928), p. 35',
    url: 'https://archive.org/details/bookofcommonpray00prot_25/page/n78',
    paragraphs: [
      'Most gracious God, we humbly beseech thee, as for the people of these United States in general, so especially for their Senate and Representatives in Congress assembled; that thou wouldest be pleased to direct and prosper all their consultations, to the advancement of thy glory, the good of thy Church, the safety, honour, and welfare of thy people; that all things may be so ordered and settled by their endeavours, upon the best and surest foundations, that peace and happiness, truth and justice, religion and piety, may be established among us for all generations. These and all other necessaries, for them, for us, and thy whole Church, we humbly beg in the Name and mediation of Jesus Christ, our most blessed Lord and Saviour.',
    ],
    contemporary: [
      'Most gracious God, we humbly pray, as for the people of these United States in general, so especially for their Senate and Representatives in Congress assembled; that you would be pleased to direct and prosper all their consultations, to the advancement of your glory, the good of your Church, the safety, honor, and welfare of your people; that all things may be so ordered and settled by their endeavors, upon the best and surest foundations, that peace and happiness, truth and justice, religion and piety, may be established among us for all generations. These and all other necessities, for them, for us, and for your whole Church, we humbly ask in the Name and mediation of Jesus Christ, our most blessed Lord and Savior.',
    ],
  },
  {
    uuid: 'e3a6fef5-24de-525a-9100-b22bb2bbcdc8',
    section: 'The Nation (Specific to the United States or Mexico)',
    title: 'For Rulers, Judges, and Magistrates',
    source: 'Common Service Book of the Lutheran Church (1918), p. 146',
    url: 'https://archive.org/details/commonserviceb00unknuoft/page/n151',
    paragraphs: [
      'O merciful Father in heaven, who holdest in thy hand all the might of man, and who hast ordained the powers that be for the punishment of evil-doers, and for the praise of them that do well, and of whom is all rule and authority in the kingdoms of the world: We humbly beseech thee, graciously regard thy servants, the President of the United States, the Governor of this Commonwealth, our Judges and Magistrates, and all the Rulers of the earth. May all that receive the sword, as thy ministers, bear it according to thy commandment. Enlighten and defend them by thy Name, O God. Grant them wisdom and understanding, that, under their peaceable governance, thy people may be guarded and directed in righteousness, quietness, and unity. Protect and prolong their lives, O God of our salvation, that we, with them, may show forth the praise of thy Name; through Jesus Christ, thy Son, our Lord.',
    ],
    contemporary: [
      'O merciful Father in heaven, you hold in your hand all human power, and you have ordained the powers that be for the punishment of those who do evil, and for the praise of those who do well, and from you is all rule and authority in the kingdoms of the world: Graciously regard your servants, the President of the United States, the Governor of this Commonwealth, our Judges and Magistrates, and all the Rulers of the earth. May all who receive the sword, as your ministers, bear it according to your commandment. Enlighten and defend them by your Name, O God. Grant them wisdom and understanding, that, under their peaceable governance, your people may be guarded and directed in righteousness, quietness, and unity. Protect and prolong their lives, O God of our salvation, that we, with them, may show forth the praise of your Name; through Jesus Christ, your Son, our Lord.',
    ],
  },
  {
    uuid: '6e70b770-3d9b-5533-b141-3027c5371ada',
    section: 'The Nation',
    title: 'For the Mayor and Council',
    source: 'Prayers for the City of God, ed. G. C. Binyon (1927), pp. 146–147',
    url: 'https://archive.org/details/prayersforcityof00biny/page/n159',
    paragraphs: [
      'Guide, O Lord, we pray thee, the Mayor and Councillors, with all, from the greatest to the least, who share in the ordering of this town; and give strength, honour, and charity to us and to all our fellow-citizens; that we may give our votes as in thy sight, and, seeking not our own, may see ever before us the vision of that free City, perfect in the heavens, whose builder and maker is God.',
    ],
    contemporary: [
      'Guide, O Lord, we pray, the Mayor and Council, with all, from the greatest to the least, who share in the ordering of this town; and give strength, honor, and charity to us and to all our fellow citizens; that we may give our votes as in your sight, and, seeking not our own, may see ever before us the vision of that free City, perfect in the heavens, whose builder and maker is God.',
    ],
  },
  {
    uuid: '168cea30-2e08-5ecd-a084-838059bb424c',
    section: 'The Nation (Specific to the United States or Mexico)',
    title: 'On Washington’s Birthday (Presidents’ Day)',
    source:
      'G. B. F. Hallock, Prayers for Special Days and Occasions (1930), pp. 14–15',
    url: 'https://archive.org/details/prayersforspecia00hall/page/n27',
    paragraphs: [
      'Almighty God, our heavenly Father, we thank thee that in the dark hours of our national life thou didst raise up thy servant, the First President of the United States, to be a leader and deliverer. Help us to keep in memory his exalted patriotism, his official integrity and his wise statesmanship. May these qualities be incentives and influences that shall be exerted upon generations to come.',
      'We bless thee for the great things thou hast done and art doing for the children of men. We consider the days of old, the years of ancient times, and unto thee do we give thanks. We give thee special praise for the wonderful grace and virtue manifested in all those, thy children, who have been the lights of the world in their several generations. For raising up thy servant, George Washington, and giving him to be the leader and commander of the people; for vouchsafing to him victory over kings, and for bestowing upon him many excellent gifts; for inclining the hearts of men in Congress assembled to wise choices, and for granting them vision of the days to come; for a settled constitution, and for equal laws; for freedom to do the thing that is right, and liberty to say the truth; for the spread of knowledge everywhere among us, and for the preservation of the faith, we bless and magnify thy holy Name, humbly beseeching thee to accept our sacrifice of thanks and praise, through Jesus Christ our only Saviour and Redeemer.',
    ],
    contemporary: [
      'Almighty God, our heavenly Father, we thank you that in the dark hours of our national life you raised up your servant, the First President of the United States, to be a leader and deliverer. Help us to keep in memory his exalted patriotism, his official integrity, and his wise statesmanship. May these qualities be incentives and influences upon generations to come.',
      'We bless you for the great things you have done and are doing for the children of men. We consider the days of old, the years of ancient times, and to you we give thanks. We give you special praise for the wonderful grace and virtue manifested in all those, your children, who have been the lights of the world in their several generations. For raising up your servant, George Washington, and giving him to be the leader and commander of the people; for granting to him victory over kings, and for bestowing upon him many excellent gifts; for inclining the hearts of those in Congress assembled to wise choices, and for granting them vision of the days to come; for a settled constitution, and for equal laws; for freedom to do the thing that is right, and liberty to say the truth; for the spread of knowledge everywhere among us, and for the preservation of the faith, we bless and magnify your holy Name, humbly asking you to accept our sacrifice of thanks and praise, through Jesus Christ our only Savior and Redeemer.',
    ],
  },
  {
    uuid: 'c29dbc4f-a52c-5333-994b-78616054d8d7',
    section: 'The Nation (Specific to the United States or Mexico)',
    title: 'On Lincoln’s Birthday (February 12)',
    source:
      'G. B. F. Hallock, Prayers for Special Days and Occasions (1930), pp. 10–11',
    url: 'https://archive.org/details/prayersforspecia00hall/page/n23',
    paragraphs: [
      'Almighty God, our heavenly Father, who by thy providence doth lead to positions of trust and responsibility, we thank thee for the rugged honesty, the fidelity and manliness that were manifested in the life of our martyred President Lincoln. Help us to appreciate the liberty and the unity he upheld and to give to our country the service of unselfish lives. Make us, like him, true lovers of our Fatherland. Help us to keep the promise our country has made to the world, the promise to be the home of freedom and brotherhood and justice for all. Help us in our lives to keep this promise. Help us in our happiness and in our strength to keep in mind the pleasures and rights of others. Make us individually and as a people to be brave and truthful and fair. Keep us in our successes free from boasting and conceit. Help all our people to become noble and great-hearted citizens, an honour to our nation and a spring of hope to our neighbours. Graciously hear our prayer and accept us, we ask in the name of Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty God, our heavenly Father, by your providence you lead people to positions of trust and responsibility: We thank you for the rugged honesty, the fidelity, and the manliness that were manifested in the life of our martyred President Lincoln. Help us to appreciate the liberty and the unity he upheld and to give to our country the service of unselfish lives. Make us, like him, true lovers of our country. Help us to keep the promise our country has made to the world, the promise to be the home of freedom and brotherhood and justice for all. Help us in our lives to keep this promise. Help us in our happiness and in our strength to keep in mind the pleasures and rights of others. Make us individually and as a people to be brave and truthful and fair. Keep us in our successes free from boasting and conceit. Help all our people to become noble and great-hearted citizens, an honor to our nation and a spring of hope to our neighbors. Graciously hear our prayer and accept us, we ask in the Name of Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'fdc2bd0b-fb12-5473-81c2-be3867001eb6',
    section: 'The Nation (Specific to the United States or Mexico)',
    title: 'On Memorial Day',
    source: 'The Book of Common Prayer (1928), p. 42',
    url: 'https://archive.org/details/bookofcommonpray00prot_25/page/n85',
    paragraphs: [
      'Almighty God, our heavenly Father, in whose hands are the living and the dead; We give thee thanks for all those thy servants who have laid down their lives in the service of our country. Grant to them thy mercy and the light of thy presence, that the good work which thou hast begun in them may be perfected; through Jesus Christ thy Son our Lord.',
    ],
    contemporary: [
      'Almighty God, our heavenly Father, in whose hands are the living and the dead: We give you thanks for all those your servants who have laid down their lives in the service of our country. Grant to them your mercy and the light of your presence, that the good work which you have begun in them may be perfected; through Jesus Christ your Son our Lord.',
    ],
  },
  {
    uuid: '1940a072-c1a0-5504-ab96-d3d0a426c75c',
    section: 'The Nation',
    title: 'For Those Who Died for Home and Country',
    source:
      'W. P. Thirkield and O. Huckel, Service and Prayers for Church and Home (1918), pp. 190–191',
    url: 'https://archive.org/details/serviceprayersfo00thir/page/n195',
    paragraphs: [
      'O Almighty God, God of the spirits of all flesh, we give thee thanks for all those who have laid down their lives for home and country; and we commend them to thy fatherly care and protection, beseeching thee that we, with them, may have our portion in the life of the world to come; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O Almighty God, God of the spirits of all flesh, we give you thanks for all those who have laid down their lives for home and country; and we commend them to your fatherly care and protection, asking that we, with them, may have our portion in the life of the world to come; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'eac1403d-f616-58e7-96ca-4a4f4cf5581c',
    section: 'The Nation (Specific to the United States or Mexico)',
    title: 'A Collect for Independence Day',
    source: 'J. H. Hobart, The Clergyman’s Companion (1843), p. 107',
    url: 'https://archive.org/details/clergymanscompan00prot/page/n112',
    paragraphs: [
      'Almighty God, who hast in all ages showed forth thy power and mercy in the wonderful preservation of thy Church, and in the protection of every nation and people professing thy holy and eternal truth, and putting their sure trust in thee: we yield thee our unfeigned thanks and praise for all thy public mercies, and more especially for that signal and wonderful manifestation of thy providence which we commemorate this day; wherefore not unto us, O Lord, not unto us, but unto thy name be ascribed all honour and glory, in all churches of the saints, from generation to generation, through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty God, in all ages you have shown forth your power and mercy in the wonderful preservation of your Church, and in the protection of every nation and people professing your holy and eternal truth, and putting their sure trust in you: We offer you our unfeigned thanks and praise for all your public mercies, and more especially for that signal and wonderful manifestation of your providence which we commemorate this day; therefore not to us, O Lord, not to us, but to your Name be ascribed all honor and glory, in all churches of the saints, from generation to generation, through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'ba1a67fc-5b31-5e24-bdd3-022dca012097',
    section: 'The Nation (Specific to the United States or Mexico)',
    title: 'A Thanksgiving for Independence Day',
    source: 'J. H. Hobart, The Clergyman’s Companion (1843), pp. 106–107',
    url: 'https://archive.org/details/clergymanscompan00prot/page/n111',
    paragraphs: [
      'O God, whose name is excellent in all the earth, and thy glory above the heavens; who as on this day didst inspire and direct the hearts of our Delegates in Congress, to lay the perpetual foundations of peace, liberty, and safety; we bless and adore thy glorious Majesty for this thy loving-kindness and providence. And we humbly pray that the devout sense of this signal mercy may renew and increase in us a spirit of love and thankfulness to thee its only author, a spirit of peaceable submission to the laws and government of our country, and a spirit of fervent zeal for our holy religion, which thou hast preserved and secured to us and our posterity. May we improve these inestimable blessings for the advancement of religion, liberty, and science, throughout this land, till the wilderness and solitary place be glad through us, and the desert rejoice and blossom as the rose; this we beg through the merits of Jesus Christ our Saviour.',
    ],
    contemporary: [
      'O God, whose Name is excellent in all the earth, and your glory above the heavens, as on this day you inspired and directed the hearts of our Delegates in Congress to lay the perpetual foundations of peace, liberty, and safety: We bless and adore your glorious Majesty for this your loving-kindness and providence. And we humbly pray that the devout sense of this signal mercy may renew and increase in us a spirit of love and thankfulness to you, its only author, a spirit of peaceable submission to the laws and government of our country, and a spirit of fervent zeal for our holy religion, which you have preserved and secured to us and our posterity. May we improve these inestimable blessings for the advancement of religion, liberty, and science, throughout this land, till the wilderness and solitary place be glad through us, and the desert rejoice and blossom as the rose; this we ask through the merits of Jesus Christ our Savior.',
    ],
  },
  {
    uuid: '5a4934fe-a1e6-5ab1-a088-c28d72c30c93',
    section: 'The Nation (Specific to the United States or Mexico)',
    title: 'On the Fourth of July',
    source:
      'W. P. Thirkield and O. Huckel, Service and Prayers for Church and Home (1918), p. 191',
    url: 'https://archive.org/details/serviceprayersfo00thir/page/n196',
    paragraphs: [
      'Almighty God, who on this day didst direct and inspire the hearts of our fathers to set forth the independence of these United States, we give all glory and praise to thee, the Author of our liberty, and the sure Defence of our safety. We pray that by thy grace we may be enabled to build wisely upon these foundations of freedom and of peace: that we may hold our liberties in due subjection to thy law, and in all things seek that righteousness which exalteth a nation. Kindle in our hearts the pure flame of sacrifice to our country’s needs; and grant that the fires of our patriotism may shine as beacon lights upon thy holy hills, O God, and may point the ways of men toward that universal brotherhood, when the nations of the world shall be one in Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty God, on this day you directed and inspired the hearts of our fathers to set forth the independence of these United States: We give all glory and praise to you, the Author of our liberty, and the sure Defense of our safety. We pray that by your grace we may be enabled to build wisely upon these foundations of freedom and of peace; that we may hold our liberties in due subjection to your law, and in all things seek that righteousness which exalts a nation. Kindle in our hearts the pure flame of sacrifice to our country’s needs; and grant that the fires of our patriotism may shine as beacon lights upon your holy hills, O God, and may point the ways of all people toward that universal brotherhood, when the nations of the world shall be one in Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'f01bb837-1bfc-5957-8d42-e43749105892',
    section: 'The Nation',
    title: 'On Any National or State Observance',
    source: 'A Book of Offices (1917), p. 170',
    url: 'https://archive.org/details/bookofofficesser00epis/page/n179',
    paragraphs: [
      'O Almighty God, who givest breath to every living thing, and of whose power it is that peoples, nations, and kindreds of men stretch forth the curtains of their habitations; We give thee hearty thanks for that spirit of brave adventure to which this nation owes its birth. We rejoice in the insuperable courage of those who, loving liberty and knowledge, have pushed away the veil of mountains and of seas, and have sought light and freedom for themselves and their children; and we pray that thou wilt give to us the same spirit, and make us a people worthy of these heroic ideals and traditions. Grant us grace ever to witness for thee among the nations. And hasten the time, we pray thee, when all the peoples of the earth shall dwell together in righteousness and peace, and war shall be no more. All which we ask in the Name of Jesus Christ, our most blessed Lord and Saviour.',
    ],
    contemporary: [
      'O Almighty God, you give breath to every living thing, and by your power peoples, nations, and kindreds stretch forth the curtains of their habitations: We give you hearty thanks for that spirit of brave adventure to which this nation owes its birth. We rejoice in the unconquerable courage of those who, loving liberty and knowledge, have pushed away the veil of mountains and of seas, and have sought light and freedom for themselves and their children; and we pray that you will give to us the same spirit, and make us a people worthy of these heroic ideals and traditions. Grant us grace ever to witness for you among the nations. And hasten the time, we pray, when all the peoples of the earth shall dwell together in righteousness and peace, and war shall be no more. All this we ask in the Name of Jesus Christ, our most blessed Lord and Savior.',
    ],
  },
  {
    uuid: '981b55ad-e39c-578e-9165-679adcfe9694',
    section: 'The Nation (Specific to Canada)',
    title: 'On the Birthday of Canada',
    source: 'The Book of Common Prayer, Canada (1918), p. 677',
    url: 'https://archive.org/details/bookofcommonpray0000chur_y1g8/page/n744',
    paragraphs: [
      'O God, the fountain of all wisdom, we bless and praise thy holy Name that thou didst move our rulers and statesmen to bring together under one government the scattered communities of our Empire on this continent, and to unite them into one Dominion from sea to sea; and we humbly beseech thee to give us grace so to serve thee that the heritage received from our fathers may be preserved in our time, and handed down unimpaired to our children; and grant that from generation to generation we may remain a people united and loyal to the Throne and Empire; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God, the fountain of all wisdom, we bless and praise your holy Name that you moved our rulers and statesmen to bring together under one government the scattered communities of our Empire on this continent, and to unite them into one Dominion from sea to sea; and we humbly ask you to give us grace so to serve you that the heritage received from our fathers may be preserved in our time, and handed down unimpaired to our children; and grant that from generation to generation we may remain a people united and loyal to the Throne and Empire; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'a19e7bf5-6895-5662-b448-127ec69a6240',
    section: 'Social Order',
    title: 'For Workers and Employers',
    source: 'The Book of Common Prayer, Canada (1918), p. 56',
    url: 'https://archive.org/details/bookofcommonpray0000chur_y1g8/page/n123',
    paragraphs: [
      'O God, who in thy providence hast appointed to every man his work: We humbly beseech thee to put away all strife and contention between those who are engaged in the labours of industry and those who employ their labour; deliver them from all greed and covetousness; and grant that they, seeking only that which is just and equal, may live and work together in brotherly union and concord, to thy glory, their own well-being, and the prosperity of this <em>Nation</em>; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'O God, in your providence you have appointed to all their work: We humbly ask you to put away all strife and contention between those who are engaged in the labors of industry and those who employ their labor; deliver them from all greed and covetousness; and grant that they, seeking only that which is just and equal, may live and work together in brotherly union and concord, to your glory, their own well-being, and the prosperity of this <em>Nation</em>; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: 'a9cfdbe1-b584-5e00-9ab0-cecf652e0014',
    section: 'The Nation',
    title: 'For the Return of Peace',
    source: 'The Book of Common Worship (1906), p. 129',
    url: 'https://archive.org/details/bookofcommonwor00pres/page/n144',
    paragraphs: [
      'Almighty and everlasting God, who makest wars to cease unto the ends of the earth; We praise and magnify that great mercy, whereby thou hast not only freed our borders from every enemy, and given us rest and quietness, but out of thine abundant goodness art shedding down the same blessed tranquillity upon the nations round about us; and we humbly beseech thee, that, being subdued by thy truth, they may evermore dwell together in love as one family of mankind; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty and everlasting God, you make wars to cease to the ends of the earth: We praise and magnify that great mercy, by which you have not only freed our borders from every enemy, and given us rest and quietness, but out of your abundant goodness are shedding down the same blessed tranquility upon the nations round about us; and we humbly pray that, being subdued by your truth, they may evermore dwell together in love as one family of mankind; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '55fc7f44-1ab9-52a1-9ee8-d8dc2580fdb3',
    section: 'The Nation',
    title: 'On Thanksgiving Day',
    source: 'Common Service Book of the Lutheran Church (1918), p. 147',
    url: 'https://archive.org/details/commonserviceb00unknuoft/page/n152',
    paragraphs: [
      'Almighty God, our heavenly Father, whose mercies are new unto us every morning, and who, though we have in no wise deserved thy goodness, dost abundantly provide for all our wants of body and soul: Give us, we pray thee, thy Holy Spirit, that we may heartily acknowledge thy merciful goodness toward us, give thanks for all thy benefits, and serve thee in willing obedience; through Jesus Christ, thy Son, our Lord.',
    ],
    contemporary: [
      'Almighty God, our heavenly Father, your mercies are new to us every morning, and, though we have in no way deserved your goodness, you abundantly provide for all our needs of body and soul: Give us, we pray, your Holy Spirit, that we may heartily acknowledge your merciful goodness toward us, give thanks for all your benefits, and serve you in willing obedience; through Jesus Christ, your Son, our Lord.',
    ],
  },
  {
    uuid: '309c711a-0a40-5817-bd0e-8b25e893fe1f',
    section: 'The Nation (Specific to the United States or Mexico)',
    title: 'A National Thanksgiving',
    source: 'The Book of Common Worship (1906), p. 121',
    url: 'https://archive.org/details/bookofcommonwor00pres/page/n136',
    paragraphs: [
      'Most high and mighty Ruler of the universe, by whom our Nation hath been established in freedom and preserved in union; We praise thee for thy favour shown unto our fathers, and thy faithfulness continued unto their children: for the rich land given us for an inheritance, and the great power entrusted to the people: for the fidelity of men set in authority, and the peace maintained by righteous laws: for protection against our enemies, and deliverance from inward strife: for an honourable place among the nations, and the promise of increasing strength. Lord, thou hast not dealt so with any people: Keep thou the Commonwealth beneath thy care, and guide the State according to thy will: and thine shall be the glory and the praise and the thanksgiving, from generation to generation.',
    ],
    contemporary: [
      'Most high and mighty Ruler of the universe, by you our Nation has been established in freedom and preserved in union: We praise you for your favor shown to our fathers, and your faithfulness continued to their children: for the rich land given us for an inheritance, and the great power entrusted to the people: for the fidelity of those set in authority, and the peace maintained by righteous laws: for protection against our enemies, and deliverance from inward strife: for an honorable place among the nations, and the promise of increasing strength. Lord, you have not dealt so with any people: Keep the Commonwealth beneath your care, and guide the State according to your will: and yours shall be the glory and the praise and the thanksgiving, from generation to generation.',
    ],
  },
  {
    uuid: 'e20f0383-3503-5ccf-8d74-290740893887',
    section: 'The Nation (Specific to the United States or Mexico)',
    title: 'At the Raising of a Flag',
    source: 'A Book of Offices (1917), pp. 172–173',
    url: 'https://archive.org/details/bookofofficesser00epis/page/n181',
    paragraphs: [
      'Almighty God, who in days of old didst lead forth thy people arrayed under the standards of their tribes to march into a land of liberty which thou appointedst for them, and to overcome all their enemies; Look upon us who are also thy people; behold and bless that which we do this day. Grant that this flag which we are about to raise in thy Name may be to us a constant reminder of the loyalty to which we are called, in the service of our country and in the fulfilment of our duty to thee.',
      'Enable us so to live that the honour and purity of our flag shall never by us be sullied with dishonour, shame, or crime. Where it waves, there let justice, truth, and purity prevail.',
      'Preserve this thy people who live under the standard of these United States from all discord and division, from all selfishness and covetous desires, and fill them with a true sense of the honourable position of duty to thee, their fellow-men, and the other nations of the earth, which thou hast called us to fill. As we follow this flag going before us, may it never lead in any way that is contrary to thy will, but rather, as we follow on, let us fulfil every purpose which thou hast for us; that walking in a straight path, and in brotherly love before thee, we may one by one, and as a nation, be protected in our own lives and in national integrity and honour, and finally be found as those who have fought a good fight and, having finished an appointed course, shall receive their reward in the presence of thee their eternal Lord and King. Grant this, O Father of all, for Jesus Christ’s sake.',
    ],
    contemporary: [
      'Almighty God, in days of old you led forth your people arrayed under the standards of their tribes to march into a land of liberty which you had appointed for them, and to overcome all their enemies: Look upon us who are also your people; behold and bless that which we do this day. Grant that this flag which we are about to raise in your Name may be to us a constant reminder of the loyalty to which we are called, in the service of our country and in the fulfillment of our duty to you.',
      'Enable us so to live that the honor and purity of our flag shall never by us be sullied with dishonor, shame, or crime. Where it waves, there let justice, truth, and purity prevail.',
      'Preserve this your people who live under the standard of these United States from all discord and division, from all selfishness and covetous desires, and fill them with a true sense of the honorable position of duty to you, to their neighbors, and to the other nations of the earth, which you have called us to fill. As we follow this flag going before us, may it never lead in any way that is contrary to your will, but rather, as we follow on, let us fulfill every purpose which you have for us; that walking in a straight path, and in brotherly love before you, we may one by one, and as a nation, be protected in our own lives and in national integrity and honor, and finally be found as those who have fought a good fight and, having finished an appointed course, shall receive their reward in the presence of you, their eternal Lord and King. Grant this, O Father of all, for Jesus Christ’s sake.',
    ],
  },
  {
    uuid: '7cbe8bd3-3f74-5a8e-a52d-b27ecc13fdde',
    section: 'The Nation',
    title: 'For Our Goodly Heritage',
    source: 'The Book of Common Prayer, Canada (1918), p. 677',
    url: 'https://archive.org/details/bookofcommonpray0000chur_y1g8/page/n744',
    paragraphs: [
      'Almighty and merciful God, who in thy wisdom dost divide to the nations their inheritance: We yield thee hearty thanks for thy loving-kindness in appointing this good land to be our dwelling place among the children of men; for the wealth and glory of its plains and mountains, its fruitful fields and teeming waters; for the precious things of heaven, the dew, the sunshine, snow and rain in their season, and the precious things of the earth and the fulness thereof; for a land wherein there is bread without scarceness. For all this, and the opportunities thus vouchsafed to us, we bless thee and magnify thy Name. And, we pray thee, grant us grace so to sanctify thee in our heritage that the world may know that thou art our God for ever and ever; through Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty and merciful God, in your wisdom you divide to the nations their inheritance: We give you hearty thanks for your loving-kindness in appointing this good land to be our dwelling place among the children of men; for the wealth and glory of its plains and mountains, its fruitful fields and teeming waters; for the precious things of heaven, the dew, the sunshine, snow and rain in their season, and the precious things of the earth and its fullness; for a land in which there is bread without scarcity. For all this, and the opportunities thus granted to us, we bless you and magnify your Name. And, we pray, grant us grace so to sanctify you in our heritage that the world may know that you are our God for ever and ever; through Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '2c8c5108-c7b1-5475-b5cb-31b3b3111bc4',
    section: 'The Nation',
    title: 'For the Founders and Preservers of Our Country',
    source: 'A Book of Offices and Prayers (1927), p. 149',
    url: 'https://archive.org/details/bookofofficespra00unse/page/n162',
    paragraphs: [
      'Lord of heaven and earth, who leddest our fathers forth, making them to go from one kingdom to another people; We yield thee hearty thanks for all that thou didst for them and art doing for the land to which they came. May we always remember them in thee, and be grateful to them through thee. We remember that their communion was to eat their bread in exile, their sacrament was to pour out their blood for others. We remember them not only as valiant in fight, but as wise in council, not only as brave warriors but as far-seeing statesmen, and incorruptible patriots. And we give thee thanks for them.',
      'We remember those of a later day, who spared not their lives that our land might be one; patriots of the newer time, prophets and martyrs of our country’s unity. And we give thee thanks for them. And we pray that we may follow their good examples and bequeath to our children a nation worthy of such founders and preservers, meet to do thy will, a kingdom subject completely to thee and to thy Christ.',
    ],
    contemporary: [
      'Lord of heaven and earth, you led our fathers forth, making them to go from one kingdom to another people: We give you hearty thanks for all that you did for them and are doing for the land to which they came. May we always remember them in you, and be grateful to them through you. We remember that their communion was to eat their bread in exile, their sacrament was to pour out their blood for others. We remember them not only as valiant in fight, but as wise in council, not only as brave warriors but as far-seeing statesmen, and incorruptible patriots. And we give you thanks for them.',
      'We remember those of a later day, who did not spare their lives, that our land might be one; patriots of the newer time, prophets and martyrs of our country’s unity. And we give you thanks for them. And we pray that we may follow their good examples and bequeath to our children a nation worthy of such founders and preservers, fit to do your will, a kingdom subject completely to you and to your Christ.',
    ],
  },
  {
    uuid: '862bf5c4-76e8-5bc2-82c9-1a2dfc62feac',
    section: 'The Nation',
    title: 'For All Patriots',
    source: 'Prayers for the City of God, ed. G. C. Binyon (1927), p. 112',
    url: 'https://archive.org/details/prayersforcityof00biny/page/n125',
    paragraphs: [
      'Thanks be to thee, O God, for all patriots, for all who have given their lives to their country, all who have spent their fortunes in her cause, all who have suffered for her sake: who have earned no fame or name: who have been baffled, scorned, mocked, persecuted. Thanks be to thee for their vision of the truth, their courage and patient courtesy, their purity and strength. Of them we have not been worthy, but do thou forgive our sins. And when thou sendest forth to us prophets and leaders, may we know that they are sent from God, and may we turn away from sin and humbly follow them in their work for thee, for thy Name’s sake.',
    ],
    contemporary: [
      'Thanks be to you, O God, for all patriots, for all who have given their lives to their country, all who have spent their fortunes in her cause, all who have suffered for her sake: who have earned no fame or name: who have been baffled, scorned, mocked, persecuted. Thanks be to you for their vision of the truth, their courage and patient courtesy, their purity and strength. Of them we have not been worthy, but forgive our sins. And when you send forth to us prophets and leaders, may we know that they are sent from God, and may we turn away from sin and humbly follow them in their work for you, for your Name’s sake.',
    ],
  },
  {
    uuid: '9372b80f-1ae9-57fc-b8f4-0d72ba064e96',
    section: 'The Nation',
    title: 'For Liberty of Worship',
    source: 'Common Service Book of the Lutheran Church (1918), p. 146',
    url: 'https://archive.org/details/commonserviceb00unknuoft/page/n151',
    paragraphs: [
      'Almighty God, who hast given us a land, wherein we are free to read and hear thy Word, to confess thy Name, and to labour together for the extension of thy kingdom: Grant, we beseech thee, that the liberty vouchsafed unto us, may be continued to our children and our children’s children, and that the power of the Gospel may here abound, to the blessing of all the nations of the earth, and to thine eternal glory; through Jesus Christ, thy Son, our Lord.',
    ],
    contemporary: [
      'Almighty God, you have given us a land in which we are free to read and hear your Word, to confess your Name, and to labor together for the extension of your kingdom: Grant, we pray, that the liberty given to us may be continued to our children and our children’s children, and that the power of the Gospel may here abound, to the blessing of all the nations of the earth, and to your eternal glory; through Jesus Christ, your Son, our Lord.',
    ],
  },
  {
    uuid: 'a3d853b9-d8ef-5089-a079-b1484c2a9410',
    section: 'The Nation',
    title: 'For the Guidance of the Nation',
    source: 'Common Service Book of the Lutheran Church (1918), p. 146',
    url: 'https://archive.org/details/commonserviceb00unknuoft/page/n151',
    paragraphs: [
      'O God, who by thy providence didst lead our forefathers to this land wherein they found refuge from oppression and freedom to worship thee: We beseech thee, ever to guide our Nation in the way of thy truth and peace, so that we may never fail in the blessing which thou hast promised to that people whose God is the Lord; through Jesus Christ, thy Son, our Lord.',
    ],
    contemporary: [
      'O God, by your providence you led our forefathers to this land in which they found refuge from oppression and freedom to worship you: Ever guide our Nation, we pray, in the way of your truth and peace, so that we may never fail in the blessing which you have promised to that people whose God is the Lord; through Jesus Christ, your Son, our Lord.',
    ],
  },
  {
    uuid: '3db137d5-918f-55ef-a9e7-d121e60bb90d',
    section: 'The Nation',
    title: 'For Wisdom and Courage in the Nation',
    source: 'J. W. Suter, A Book of Collects (1919)',
    url: 'https://anglicanhistory.org/liturgy/suter_collects1919.html',
    paragraphs: [
      'Grant, we beseech thee, O God, to the people of this nation, wisdom to know what things they ought to do, and courage and power faithfully to perform the same; that we may be loyal to our country’s calling, and faithful to thee; through our Lord and Saviour Jesus Christ.',
    ],
    contemporary: [
      'Grant, O God, to the people of this nation, wisdom to know what things they ought to do, and courage and power faithfully to perform them; that we may be loyal to our country’s calling, and faithful to you; through our Lord and Savior Jesus Christ.',
    ],
  },
  {
    uuid: 'd10e4f47-ff7e-587b-a80a-8549d603c063',
    section: 'The Nation',
    title: 'For a Nation’s Forgiveness',
    source: 'J. W. Suter, A Book of Collects (1919)',
    url: 'https://anglicanhistory.org/liturgy/suter_collects1919.html',
    paragraphs: [
      'Almighty God, Ruler of all the peoples of the earth; Forgive, we beseech thee, our shortcomings as a nation; purify our hearts to see and love the truth; give wisdom to our counsellors, and steadfastness to our people; and bring us at last to that fair city of peace whose foundations are mercy, justice, and good-will, and whose Builder and Maker thou art; through thy Son, Jesus Christ our Lord.',
    ],
    contemporary: [
      'Almighty God, Ruler of all the peoples of the earth: Forgive, we pray, our shortcomings as a nation; purify our hearts to see and love the truth; give wisdom to our counselors, and steadfastness to our people; and bring us at last to that fair city of peace whose foundations are mercy, justice, and good will, and whose Builder and Maker you are; through your Son, Jesus Christ our Lord.',
    ],
  },
  {
    uuid: '53945717-482b-5f5b-8fbc-37588bb151b7',
    section: 'The Nation',
    title: 'For Deliverance from National Sins',
    source: 'The Book of Common Worship (1906), p. 130',
    url: 'https://archive.org/details/bookofcommonwor00pres/page/n145',
    paragraphs: [
      'Lord God Almighty, defend our land, we beseech thee, from the secret power and the open shame of great national sins. From all dishonesty and civic corruption; from all vainglory and selfish luxury; from all cruelty and the spirit of violence; from covetousness which is idolatry; from impurity which defiles the temple of the Holy Spirit; and from intemperance which is the mother of many crimes and sorrows; good Lord, deliver and save us, and our children, and our children’s children, in the land which thou hast blessed with the light of pure religion; through Jesus Christ, our only Saviour and King.',
    ],
    contemporary: [
      'Lord God Almighty, defend our land, we pray, from the secret power and the open shame of great national sins. From all dishonesty and civic corruption; from all vainglory and selfish luxury; from all cruelty and the spirit of violence; from covetousness, which is idolatry; from impurity, which defiles the temple of the Holy Spirit; and from intemperance, which is the mother of many crimes and sorrows; good Lord, deliver and save us, and our children, and our children’s children, in the land which you have blessed with the light of pure religion; through Jesus Christ, our only Savior and King.',
    ],
  },
  {
    uuid: '1ff6e58f-23cc-5858-a444-68a840827f7f',
    section: 'The Nation',
    title: 'A National Confession',
    source: 'Prayers for the City of God, ed. G. C. Binyon (1927), pp. 167–168',
    url: 'https://archive.org/details/prayersforcityof00biny/page/n180',
    paragraphs: [
      'O thou, whose commandment is life eternal, we confess that we have broken thy Law, in that we have sought our own gain and good rather than thy gracious will, who willest good unto all men. We have sinned by class injustice, by indifference to the sufferings of the poor, by want of patriotism, by hypocrisy and secret self-seeking. But do thou in thy mercy hear us. Turn thou our hearts that we may truly repent, and utterly abhor the great and manifold evils which our sins have brought upon the nation. Break down our idols of pride and wealth. Shatter our self-love. Open our eyes to know in daily life, in public work, that thou alone art God. Thee only let us worship, thee only let us serve, for his sake, who sought not his own will but thine alone.',
    ],
    contemporary: [
      'O God, whose commandment is life eternal, we confess that we have broken your Law, in that we have sought our own gain and good rather than your gracious will, for you will good to all people. We have sinned by class injustice, by indifference to the sufferings of the poor, by want of patriotism, by hypocrisy and secret self-seeking. But in your mercy hear us. Turn our hearts, that we may truly repent, and utterly abhor the great and manifold evils which our sins have brought upon the nation. Break down our idols of pride and wealth. Shatter our self-love. Open our eyes to know in daily life, in public work, that you alone are God. You only let us worship, you only let us serve, for the sake of him who sought not his own will but yours alone.',
    ],
  },
  {
    uuid: 'bc1e6ed2-c74f-507b-8375-9142b4cd7cf3',
    section: 'The Nation',
    title: 'In Time of National Distress',
    source: 'Common Service Book of the Lutheran Church (1918), p. 146',
    url: 'https://archive.org/details/commonserviceb00unknuoft/page/n151',
    paragraphs: [
      'Most loving and gracious Lord God, who for our many grievous sins art pleased sorely to chasten us: We flee to thy tender and fatherly compassion alone, beseeching thee that, as a father pitieth his children, thou wouldest pity us miserable sinners; turn away thy righteous wrath, and give us not over to deserved death, but deliver us, that we may now and evermore praise thee, O gracious God and Father, who desirest not the death of a sinner, but rather that he may turn from his wickedness and live; through Jesus Christ, thy Son, our Lord.',
    ],
    contemporary: [
      'Most loving and gracious Lord God, for our many grievous sins you are pleased sorely to chasten us: We flee to your tender and fatherly compassion alone, asking that, as a father pities his children, you would pity us miserable sinners; turn away your righteous wrath, and do not give us over to deserved death, but deliver us, that we may now and evermore praise you, O gracious God and Father, who desire not the death of sinners, but rather that they may turn from their wickedness and live; through Jesus Christ, your Son, our Lord.',
    ],
  },
  {
    uuid: 'aea1471f-192a-556d-894f-046236596d81',
    section: 'The Nation',
    title: 'For Good Citizens',
    source:
      'G. B. F. Hallock, Prayers for Special Days and Occasions (1930), pp. 52–53',
    url: 'https://archive.org/details/prayersforspecia00hall/page/n65',
    paragraphs: [
      'May we render such service as our country asks of every citizen. May we not only obey its laws but respect and uphold them, not only avoid its courts of law but do them honour. May we pay our taxes cheerfully, remembering that for all society has given to us we owe something in return.',
      'May we form intelligent opinions of public policy and express them in earnest discussion and disinterested vote. May we give honour to those public servants to whom honour is due. May we remember that the greatness of any nation depends on the virtue of its citizens and that no nation can endure which forgets God. So may we be clean and straight and upright in our personal life. Help us to offer thee and the land we love a life that has worth and beauty, integrity and power. We ask through Christ.',
    ],
    contemporary: [
      'May we render such service as our country asks of every citizen. May we not only obey its laws but respect and uphold them, not only avoid its courts of law but do them honor. May we pay our taxes cheerfully, remembering that for all society has given to us we owe something in return.',
      'May we form intelligent opinions of public policy and express them in earnest discussion and disinterested vote. May we give honor to those public servants to whom honor is due. May we remember that the greatness of any nation depends on the virtue of its citizens and that no nation can endure which forgets God. So may we be clean and straight and upright in our personal life. Help us to offer you and the land we love a life that has worth and beauty, integrity and power. We ask through Christ.',
    ],
  },
];
