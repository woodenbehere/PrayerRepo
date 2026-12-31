/* Everyday prayers: the ones every Catholic learns first, the creeds and the acts */
/* =====================================================================
   ✎  HOW A PRAYER IS WRITTEN (the same in every file of this folder)
   id     its short name, never changed once published: favorites and shared links use it
   cat    the category or categories it belongs to (see 0010-categories.js); the first is its home
   title  what the lists show;   aka: other names people search for
   from   where the text comes from;   en / la: the words in English and Latin
   In the words themselves: a blank line starts a new paragraph, "V. " and "R. " start a versicle and
   its response, "Holy Mary | pray for us" is a line of a litany, [square brackets] make a small gray
   note, "# " a heading, and "@hail-mary" on a line of its own puts in that whole prayer.
   Prayers that repeat: "= our-father hail-mary*10" is a row of icons to tap or swipe through. Words that belong to one
   prayer only go in its parts: { title, icon, en, la }, icons being in 0170-bead-icons.js. times: 3 makes a short
   prayer a row of itself.
   ===================================================================== */
const PRAYERS = [];
PRAYERS.push(
  {
    id: 'sign-of-the-cross',
    cat: 'everyday',
    title: 'Sign of the Cross',
    aka: 'Signum Crucis',
    from: 'Traditional; Matthew 28:19',
    en: `In the name of the Father, and of the Son, and of the Holy Spirit. Amen.`,
    la: `In nomine Patris, et Filii, et Spiritus Sancti. Amen.`,
  },
  {
    id: 'our-father',
    cat: 'everyday rosary',
    title: 'Our Father',
    aka: 'Pater Noster, The Lord’s Prayer',
    from: 'Matthew 6:9–13, traditional English',
    en: `Our Father, who art in heaven, hallowed be Thy name; Thy kingdom come; Thy will be done on earth as it is in heaven.

Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.`,
    la: `Pater noster, qui es in caelis, sanctificetur nomen tuum. Adveniat regnum tuum. Fiat voluntas tua, sicut in caelo et in terra.

Panem nostrum quotidianum da nobis hodie, et dimitte nobis debita nostra, sicut et nos dimittimus debitoribus nostris. Et ne nos inducas in tentationem, sed libera nos a malo. Amen.`,
  },
  {
    id: 'hail-mary',
    cat: 'everyday mary rosary',
    title: 'Hail Mary',
    aka: 'Ave Maria',
    from: 'Luke 1:28, 42, and tradition',
    en: `Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus.

Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.`,
    la: `Ave Maria, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus.

Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostrae. Amen.`,
  },
  {
    id: 'glory-be',
    cat: 'everyday rosary',
    title: 'Glory Be',
    aka: 'Gloria Patri, Doxology',
    from: 'Traditional',
    en: `Glory be to the Father, and to the Son, and to the Holy Spirit.

As it was in the beginning, is now, and ever shall be, world without end. Amen.`,
    la: `Gloria Patri, et Filio, et Spiritui Sancto.

Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.`,
  },
  {
    id: 'apostles-creed',
    cat: 'everyday rosary',
    title: 'Apostles’ Creed',
    aka: 'Symbolum Apostolorum, Credo, I believe in God',
    from: 'The ancient baptismal creed of Rome',
    en: `I believe in God, the Father almighty, Creator of heaven and earth, and in Jesus Christ, His only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; He descended into hell; on the third day He rose again from the dead; He ascended into heaven, and is seated at the right hand of God the Father almighty; from there He will come to judge the living and the dead.

I believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.`,
    la: `Credo in Deum, Patrem omnipotentem, Creatorem caeli et terrae. Et in Iesum Christum, Filium eius unicum, Dominum nostrum: qui conceptus est de Spiritu Sancto, natus ex Maria Virgine, passus sub Pontio Pilato, crucifixus, mortuus, et sepultus: descendit ad inferos; tertia die resurrexit a mortuis; ascendit ad caelos; sedet ad dexteram Dei Patris omnipotentis: inde venturus est iudicare vivos et mortuos.

Credo in Spiritum Sanctum, sanctam Ecclesiam catholicam, Sanctorum communionem, remissionem peccatorum, carnis resurrectionem, vitam aeternam. Amen.`,
  },
  {
    id: 'nicene-creed',
    cat: 'everyday mass',
    title: 'Nicene Creed',
    aka: 'Credo, Symbolum Nicaenum, I believe in one God',
    from: 'Councils of Nicaea (325) and Constantinople (381); traditional hand-missal English',
    en: `I believe in one God, the Father almighty, maker of heaven and earth, and of all things visible and invisible.

And in one Lord Jesus Christ, the only-begotten Son of God, born of the Father before all ages; God of God, Light of Light, true God of true God; begotten, not made; consubstantial with the Father; by whom all things were made.

Who for us men, and for our salvation, came down from heaven, and was incarnate by the Holy Spirit of the Virgin Mary, and was made man.

He was crucified also for us, suffered under Pontius Pilate, and was buried. And the third day He rose again according to the Scriptures, and ascended into heaven. He sitteth at the right hand of the Father; and He shall come again with glory to judge the living and the dead; of whose kingdom there shall be no end.

And in the Holy Spirit, the Lord and giver of life, who proceedeth from the Father and the Son; who together with the Father and the Son is adored and glorified; who spoke by the prophets.

And in one, holy, catholic and apostolic Church. I confess one baptism for the remission of sins. And I look for the resurrection of the dead, and the life of the world to come. Amen.`,
    la: `Credo in unum Deum, Patrem omnipotentem, factorem caeli et terrae, visibilium omnium et invisibilium.

Et in unum Dominum Iesum Christum, Filium Dei unigenitum, et ex Patre natum ante omnia saecula. Deum de Deo, lumen de lumine, Deum verum de Deo vero, genitum, non factum, consubstantialem Patri: per quem omnia facta sunt.

Qui propter nos homines et propter nostram salutem descendit de caelis. Et incarnatus est de Spiritu Sancto ex Maria Virgine, et homo factus est.

Crucifixus etiam pro nobis sub Pontio Pilato; passus et sepultus est, et resurrexit tertia die, secundum Scripturas, et ascendit in caelum, sedet ad dexteram Patris. Et iterum venturus est cum gloria, iudicare vivos et mortuos, cuius regni non erit finis.

Et in Spiritum Sanctum, Dominum et vivificantem: qui ex Patre Filioque procedit. Qui cum Patre et Filio simul adoratur et conglorificatur: qui locutus est per prophetas.

Et unam, sanctam, catholicam et apostolicam Ecclesiam. Confiteor unum baptisma in remissionem peccatorum. Et exspecto resurrectionem mortuorum, et vitam venturi saeculi. Amen.`,
  },
  {
    id: 'act-of-contrition',
    cat: 'everyday confession',
    title: 'Act of Contrition',
    aka: 'O my God I am heartily sorry',
    from: 'Traditional',
    en: `O my God, I am heartily sorry for having offended Thee, and I detest all my sins because of Thy just punishments, but most of all because they offend Thee, my God, who art all good and deserving of all my love.

I firmly resolve, with the help of Thy grace, to sin no more and to avoid the near occasion of sin. Amen.`,
  },
  {
    id: 'act-of-faith',
    cat: 'everyday',
    title: 'Act of Faith',
    aka: 'Actus fidei',
    from: 'Traditional (Baltimore Catechism)',
    en: `O my God, I firmly believe that Thou art one God in three divine Persons, Father, Son and Holy Spirit. I believe that Thy divine Son became man and died for our sins, and that He will come to judge the living and the dead.

I believe these and all the truths which the holy Catholic Church teaches, because Thou hast revealed them, who canst neither deceive nor be deceived. Amen.`,
  },
  {
    id: 'act-of-hope',
    cat: 'everyday',
    title: 'Act of Hope',
    aka: 'Actus spei',
    from: 'Traditional (Baltimore Catechism)',
    en: `O my God, relying on Thy almighty power and infinite goodness and promises, I hope to obtain pardon of my sins, the help of Thy grace, and life everlasting, through the merits of Jesus Christ, my Lord and Redeemer. Amen.`,
  },
  {
    id: 'act-of-charity',
    cat: 'everyday',
    title: 'Act of Charity',
    aka: 'Act of Love, Actus caritatis',
    from: 'Traditional (Baltimore Catechism)',
    en: `O my God, I love Thee above all things, with my whole heart and soul, because Thou art all good and worthy of all love. I love my neighbor as myself for the love of Thee. I forgive all who have injured me, and I ask pardon of all whom I have injured. Amen.`,
  },
  {
    id: 'guardian-angel',
    cat: 'everyday day protection saints',
    title: 'Guardian Angel Prayer',
    aka: 'Angel of God, Angele Dei',
    from: 'Traditional',
    en: `Angel of God, my guardian dear, to whom God’s love commits me here, ever this day be at my side, to light and guard, to rule and guide. Amen.`,
    la: `Angele Dei, qui custos es mei, me tibi commissum pietate superna, illumina, custodi, rege et guberna. Amen.`,
  },
  {
    id: 'grace-before-meals',
    cat: 'everyday home',
    title: 'Grace Before Meals',
    aka: 'Bless us O Lord, Benedic Domine nos',
    from: 'Roman Ritual, blessing of the table',
    en: `Bless us, O Lord, and these Thy gifts, which we are about to receive from Thy bounty, through Christ our Lord. Amen.`,
    la: `Benedic, Domine, nos, et haec tua dona, quae de tua largitate sumus sumpturi. Per Christum Dominum nostrum. Amen.`,
  },
  {
    id: 'grace-after-meals',
    cat: 'everyday home',
    title: 'Grace After Meals',
    aka: 'We give Thee thanks, Agimus tibi gratias',
    from: 'Roman Ritual, blessing of the table',
    en: `We give Thee thanks, almighty God, for all Thy benefits, who livest and reignest, world without end. Amen.

May the souls of the faithful departed, through the mercy of God, rest in peace. Amen.`,
    la: `Agimus tibi gratias, omnipotens Deus, pro universis beneficiis tuis, qui vivis et regnas in saecula saeculorum. Amen.

Fidelium animae, per misericordiam Dei, requiescant in pace. Amen.`,
  },
  {
    id: 'jesus-prayer',
    cat: 'everyday jesus',
    title: 'The Jesus Prayer',
    aka: 'Lord Jesus Christ Son of God',
    from: 'Christian East; Luke 18:13',
    en: `Lord Jesus Christ, Son of God, have mercy on me, a sinner.

[Repeat it slowly and quietly, for as long as you like.]`,
  },
  {
    id: 'short-prayers',
    cat: 'everyday',
    title: 'Short Prayers for Any Moment',
    aka: 'Aspirations, ejaculations, My Jesus mercy',
    from: 'Traditional aspirations',
    en: `[One breath is long enough for any of these.]

My Jesus, mercy.

My Lord and my God!

Jesus, meek and humble of heart, make my heart like unto Thine.

Most Sacred Heart of Jesus, have mercy on us.

Lord, I believe; help Thou mine unbelief.

O Mary, conceived without sin, pray for us who have recourse to thee.

Jesus, Mary and Joseph.

Thy will be done.

Praised be Jesus Christ, now and for ever.`,
  }
);
