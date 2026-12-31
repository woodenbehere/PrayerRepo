/* The Rosary, chaplets, the Fatima prayers and the Way of the Cross */
PRAYERS.push(
  {
    id: 'rosary',
    cat: 'rosary mary',
    title: 'How to Pray the Rosary',
    aka: 'Holy Rosary, mysteries, joyful sorrowful glorious luminous',
    from: 'Traditional',
    en: `[Tap an icon or swipe the box to go from prayer to prayer.]

# To begin
[On the crucifix and the first five beads. The three Hail Marys are for faith, hope and charity.]
= sign-of-the-cross apostles-creed our-father hail-mary*3 glory-be

[Joyful Mysteries: Monday and Saturday. Sorrowful: Tuesday and Friday. Glorious: Wednesday and Sunday. Luminous: Thursday. Name the mystery and picture it while you pray.]

# First Decade
Joyful: The Annunciation
Sorrowful: The Agony in the Garden
Glorious: The Resurrection
Luminous: The Baptism in the Jordan
= our-father hail-mary*10 glory-be fatima-o-my-jesus

# Second Decade
Joyful: The Visitation
Sorrowful: The Scourging at the Pillar
Glorious: The Ascension
Luminous: The Wedding at Cana
= our-father hail-mary*10 glory-be fatima-o-my-jesus

# Third Decade
Joyful: The Birth of Our Lord
Sorrowful: The Crowning with Thorns
Glorious: The Descent of the Holy Spirit
Luminous: The Proclamation of the Kingdom
= our-father hail-mary*10 glory-be fatima-o-my-jesus

# Fourth Decade
Joyful: The Presentation in the Temple
Sorrowful: The Carrying of the Cross
Glorious: The Assumption
Luminous: The Transfiguration
= our-father hail-mary*10 glory-be fatima-o-my-jesus

# Fifth Decade
Joyful: The Finding in the Temple
Sorrowful: The Crucifixion
Glorious: The Coronation of Mary
Luminous: The Institution of the Eucharist
= our-father hail-mary*10 glory-be fatima-o-my-jesus

# After the five decades
= hail-holy-queen after`,
    parts: {
      after: {
        title: 'Prayer After the Rosary',
        icon: 'rosary',
        en: `Let us pray. O God, whose only-begotten Son, by His life, death and resurrection, has purchased for us the rewards of eternal life; grant, we beseech Thee, that, meditating upon these mysteries of the Most Holy Rosary of the Blessed Virgin Mary, we may imitate what they contain and obtain what they promise, through the same Christ our Lord. Amen.`,
      },
    },
  },
  {
    id: 'fatima-o-my-jesus',
    cat: 'rosary',
    title: 'O My Jesus',
    aka: 'Fatima prayer, Decade prayer',
    from: 'Our Lady at Fatima, 13 July 1917',
    en: `O my Jesus, forgive us our sins, save us from the fires of hell; lead all souls to heaven, especially those in most need of Thy mercy.`,
    la: `O mi Iesu, dimitte nobis debita nostra, libera nos ab igne inferni, perduc in caelum omnes animas, praesertim eas quae misericordiae tuae maxime indigent.`,
  },
  {
    id: 'fatima-pardon',
    cat: 'rosary jesus',
    title: 'Fatima Pardon Prayer',
    aka: 'My God I believe I adore I hope and I love Thee, Angel of Peace',
    from: 'The Angel at Fatima, 1916; said three times',
    times: 3,
    en: `My God, I believe, I adore, I hope, and I love Thee! I ask forgiveness for those who do not believe, do not adore, do not hope, and do not love Thee.`,
  },
  {
    id: 'fatima-angel',
    cat: 'rosary mass',
    title: 'Fatima Angel’s Prayer',
    aka: 'Most Holy Trinity Father Son and Holy Spirit I adore Thee profoundly',
    from: 'The Angel at Fatima, 1916',
    en: `Most Holy Trinity, Father, Son and Holy Spirit, I adore Thee profoundly. I offer Thee the most precious Body, Blood, Soul and Divinity of Jesus Christ, present in all the tabernacles of the world, in reparation for the outrages, sacrileges and indifference by which He is offended.

And through the infinite merits of His Most Sacred Heart and the Immaculate Heart of Mary, I beg of Thee the conversion of poor sinners. Amen.`,
  },
  {
    id: 'divine-mercy-chaplet',
    cat: 'rosary jesus',
    title: 'Chaplet of Divine Mercy',
    aka: 'St. Faustina, for the sake of His sorrowful Passion',
    from: 'St. Faustina Kowalska, 1935; prayed on Rosary beads',
    en: `# To begin
= our-father hail-mary apostles-creed

# First Decade
= offering passion*10

# Second Decade
= offering passion*10

# Third Decade
= offering passion*10

# Fourth Decade
= offering passion*10

# Fifth Decade
= offering passion*10

# To finish
= holy-god*3`,
    parts: {
      offering: {
        title: 'Eternal Father',
        icon: 'chalice',
        en: `Eternal Father, I offer You the Body and Blood, Soul and Divinity of Your dearly beloved Son, Our Lord Jesus Christ, in atonement for our sins and those of the whole world.`,
      },
      passion: {
        title: 'For the Sake of His Passion',
        icon: 'mercy',
        en: `For the sake of His sorrowful Passion, have mercy on us and on the whole world.`,
      },
      'holy-god': {
        title: 'Holy God',
        icon: 'trinity',
        en: `Holy God, Holy Mighty One, Holy Immortal One, have mercy on us and on the whole world.`,
      },
    },
  },
  {
    id: 'st-michael-chaplet',
    cat: 'rosary saints protection',
    title: 'Chaplet of St. Michael',
    aka: 'Nine choirs of angels, Antonia d’Astonac',
    from: 'Approved by Pope Pius IX, 1851',
    en: `V. O God, come to my assistance.
R. O Lord, make haste to help me.

= glory-be

# 1. Seraphim
By the intercession of St. Michael and the celestial choir of Seraphim, may the Lord make us worthy to burn with the fire of perfect charity. Amen.
= our-father hail-mary*3

# 2. Cherubim
By the intercession of St. Michael and the celestial choir of Cherubim, may the Lord vouchsafe to grant us grace to leave the ways of wickedness and run in the paths of Christian perfection. Amen.
= our-father hail-mary*3

# 3. Thrones
By the intercession of St. Michael and the celestial choir of Thrones, may the Lord infuse into our hearts a true and sincere spirit of humility. Amen.
= our-father hail-mary*3

# 4. Dominions
By the intercession of St. Michael and the celestial choir of Dominions, may the Lord give us grace to govern our senses and subdue our unruly passions. Amen.
= our-father hail-mary*3

# 5. Virtues
By the intercession of St. Michael and the celestial choir of Virtues, may the Lord preserve us from evil, and suffer us not to fall into temptation. Amen.
= our-father hail-mary*3

# 6. Powers
By the intercession of St. Michael and the celestial choir of Powers, may the Lord vouchsafe to protect our souls against the snares and temptations of the devil. Amen.
= our-father hail-mary*3

# 7. Principalities
By the intercession of St. Michael and the celestial choir of Principalities, may God fill our souls with a true spirit of obedience. Amen.
= our-father hail-mary*3

# 8. Archangels
By the intercession of St. Michael and the celestial choir of Archangels, may the Lord give us perseverance in faith and in all good works, in order that we may gain the glory of paradise. Amen.
= our-father hail-mary*3

# 9. Angels
By the intercession of St. Michael and the celestial choir of Angels, may the Lord grant us to be protected by them in this mortal life and conducted hereafter to eternal glory. Amen.
= our-father hail-mary*3

# Four last beads
[One Our Father each in honor of St. Michael, St. Gabriel, St. Raphael, and our Guardian Angel.]
= our-father*4

# To finish
O glorious Prince St. Michael, chief and commander of the heavenly hosts, guardian of souls, vanquisher of rebel spirits, servant in the house of the Divine King, and our admirable conductor, thou who dost shine with excellence and superhuman virtue, vouchsafe to deliver us from all evil, who turn to thee with confidence, and enable us by thy gracious protection to serve God more and more faithfully every day.

V. Pray for us, O glorious St. Michael, Prince of the Church of Jesus Christ.
R. That we may be made worthy of His promises.`,
  },
  {
    id: 'seven-sorrows',
    cat: 'rosary mary',
    title: 'Chaplet of the Seven Sorrows',
    aka: 'Seven Dolors, Servite Rosary, Our Lady of Sorrows',
    from: 'Traditional devotion of the Servite Order',
    en: `[At each sorrow, think of what Our Lady suffered.]

# 1. The prophecy of Simeon
= our-father hail-mary*7

# 2. The flight into Egypt
= our-father hail-mary*7

# 3. The loss of the Child Jesus in the Temple
= our-father hail-mary*7

# 4. Mary meets Jesus carrying His Cross
= our-father hail-mary*7

# 5. The Crucifixion
= our-father hail-mary*7

# 6. Mary receives the body of Jesus from the Cross
= our-father hail-mary*7

# 7. The body of Jesus is laid in the tomb
= our-father hail-mary*7

# In honor of her tears
= hail-mary*3

# To finish
V. Pray for us, O most sorrowful Virgin.
R. That we may be made worthy of the promises of Christ.

Let us pray. Lord Jesus, we now implore, both for the present and for the hour of our death, the intercession of the most Blessed Virgin Mary, Thy Mother, whose holy soul was pierced at the time of Thy Passion by a sword of grief. Grant us this favor, O Saviour of the world, who livest and reignest with the Father and the Holy Spirit, for ever and ever. Amen.`,
  },
  {
    id: 'angelic-trisagion',
    cat: 'rosary',
    title: 'The Angelic Trisagion',
    aka: 'Trisagium Angelicum, Holy Trinity, Blessed Trinity, Trinitarians, Thrice Holy, Holy God Holy Strong One, Trinity Sunday',
    from: 'Traditional devotion of the Trinitarian Order; the closing prayer is the collect of Trinity Sunday',
    en: `# To begin
@sign-of-the-cross

V. Lord, open my lips.
R. And my mouth shall declare Thy praise.
V. O God, come to my assistance.
R. O Lord, make haste to help me.

@glory-be

# In honor of the Father
= holy-god our-father praise*9 glory-be

# In honor of the Son
= holy-god our-father praise*9 glory-be

# In honor of the Holy Spirit
= holy-god our-father praise*9 glory-be

# To finish
God the Father unbegotten, only-begotten Son, and Holy Spirit, the Comforter; holy and undivided Trinity, with all our hearts we acknowledge Thee: Glory to Thee for ever.

V. Let us bless the Father, and the Son, with the Holy Spirit.
R. Let us praise and exalt Him above all for ever.

Let us pray. Almighty and everlasting God, who hast given to Thy servants, in the confession of the true faith, to acknowledge the glory of the eternal Trinity, and in the power of Thy majesty to adore the Unity: grant, we beseech Thee, that by steadfastness in this same faith we may ever be guarded against all adversity. Through Christ our Lord. Amen.

Set us free, save us, give us life, O Blessed Trinity!`,
    la: `# To begin
@sign-of-the-cross

V. Domine, labia mea aperies.
R. Et os meum annuntiabit laudem tuam.
V. Deus, in adiutorium meum intende.
R. Domine, ad adiuvandum me festina.

@glory-be

# In honor of the Father
= holy-god our-father praise*9 glory-be

# In honor of the Son
= holy-god our-father praise*9 glory-be

# In honor of the Holy Spirit
= holy-god our-father praise*9 glory-be

# To finish
Te Deum Patrem ingenitum, te Filium unigenitum, te Spiritum Sanctum Paraclitum, sanctam et individuam Trinitatem, toto corde et ore confitemur, laudamus atque benedicimus: tibi gloria in saecula.

V. Benedicamus Patrem, et Filium, cum Sancto Spiritu.
R. Laudemus et superexaltemus eum in saecula.

Oremus. Omnipotens sempiterne Deus, qui dedisti famulis tuis, in confessione verae fidei, aeternae Trinitatis gloriam agnoscere, et in potentia maiestatis adorare Unitatem: quaesumus, ut, eiusdem fidei firmitate, ab omnibus semper muniamur adversis. Per Christum Dominum nostrum. Amen.

Libera nos, salva nos, vivifica nos, O Beata Trinitas!`,
    parts: {
      'holy-god': {
        title: 'Holy God',
        icon: 'trinity',
        en: `Holy God, Holy Strong One, Holy Immortal One, have mercy on us.`,
        la: `Sanctus Deus, Sanctus fortis, Sanctus immortalis, miserere nobis.`,
      },
      praise: {
        title: 'Praise to the Trinity',
        icon: 'flame',
        en: `V. To Thee, O Blessed Trinity, be praise, and honor, and thanksgiving, for ever and ever!
R. Holy, holy, holy Lord, God of hosts. Heaven and earth are filled with Thy glory.`,
        la: `V. Tibi laus, tibi gloria, tibi gratiarum actio in saecula sempiterna, O Beata Trinitas.
R. Sanctus, sanctus, sanctus Dominus Deus exercituum: pleni sunt caeli et terra gloria tua.`,
      },
    },
  },
  {
    id: 'stations-of-the-cross',
    cat: 'rosary jesus',
    title: 'The Way of the Cross',
    aka: 'Stations of the Cross, Via Crucis, Lent',
    from: 'The fourteen traditional stations, with verses from the Douay-Rheims Bible',
    en: `[Walk from station to station, or make the way in your heart. Stop a while at each one.]

@act-of-contrition

# 1. Jesus is condemned to death
@we-adore-thee

Pilate saith to them: What shall I do then with Jesus that is called Christ? They say all: Let him be crucified. The governor said to them: Why, what evil hath he done? But they cried out the more, saying: Let him be crucified.

[Matthew 27:22–23]
= our-father hail-mary glory-be

# 2. Jesus takes up His Cross
@we-adore-thee

And bearing his own cross, he went forth to the place which is called Calvary, but in Hebrew Golgotha.

[John 19:17]
= our-father hail-mary glory-be

# 3. Jesus falls the first time
@we-adore-thee

Surely he hath borne our infirmities and carried our sorrows: and we have thought him as it were a leper, and as one struck by God and afflicted.

[Isaias 53:4]
= our-father hail-mary glory-be

# 4. Jesus meets His Mother
@we-adore-thee

And Simeon blessed them and said to Mary his mother: Behold this child is set for the fall and for the resurrection of many in Israel and for a sign which shall be contradicted. And thy own soul a sword shall pierce, that, out of many hearts thoughts may be revealed.

[Luke 2:34–35]
= our-father hail-mary glory-be

# 5. Simon of Cyrene helps Jesus carry the Cross
@we-adore-thee

And as they led him away, they laid hold of one Simon of Cyrene, coming from the country; and they laid the cross on him to carry after Jesus.

[Luke 23:26]
= our-father hail-mary glory-be

# 6. Veronica wipes the face of Jesus
@we-adore-thee

My heart hath said to thee: My face hath sought thee: thy face, O Lord, will I still seek.

[Psalm 26:8]
= our-father hail-mary glory-be

# 7. Jesus falls the second time
@we-adore-thee

But he was wounded for our iniquities, he was bruised for our sins: the chastisement of our peace was upon him, and by his bruises we are healed.

[Isaias 53:5]
= our-father hail-mary glory-be

# 8. Jesus meets the women of Jerusalem
@we-adore-thee

And there followed him a great multitude of people and of women, who bewailed and lamented him. But Jesus turning to them, said: Daughters of Jerusalem, weep not over me; but weep for yourselves and for your children.

[Luke 23:27–28]
= our-father hail-mary glory-be

# 9. Jesus falls the third time
@we-adore-thee

All we like sheep have gone astray, every one hath turned aside into his own way: and the Lord hath laid on him the iniquity of us all.

[Isaias 53:6]
= our-father hail-mary glory-be

# 10. Jesus is stripped of His garments
@we-adore-thee

And after they had crucified him, they divided his garments, casting lots; that it might be fulfilled which was spoken by the prophet, saying: They divided my garments among them; and upon my vesture they cast lots.

[Matthew 27:35]
= our-father hail-mary glory-be

# 11. Jesus is nailed to the Cross
@we-adore-thee

And when they were come to the place which is called Calvary, they crucified him there: and the robbers, one on the right hand, and the other on the left. And Jesus said: Father, forgive them, for they know not what they do. But they, dividing his garments, cast lots.

[Luke 23:33–34]
= our-father hail-mary glory-be

# 12. Jesus dies on the Cross
@we-adore-thee

And it was almost the sixth hour: and there was darkness over all the earth until the ninth hour. And the sun was darkened, and the veil of the temple was rent in the midst. And Jesus crying with a loud voice, said: Father, into thy hands I commend my spirit. And saying this, he gave up the ghost.

[Luke 23:44–46]
= our-father hail-mary glory-be

# 13. Jesus is taken down from the Cross
@we-adore-thee

This man went to Pilate and begged the body of Jesus. And taking him down, he wrapped him in fine linen and laid him in a sepulchre that was hewed in stone, wherein never yet any man had been laid.

[Luke 23:52–53]
= our-father hail-mary glory-be

# 14. Jesus is laid in the tomb
@we-adore-thee

And Joseph taking the body wrapped it up in a clean linen cloth: And laid it in his own new monument, which he had hewed out in a rock. And he rolled a great stone to the door of the monument and went his way.

[Matthew 27:59–60]
= our-father hail-mary glory-be

# To finish
[For the intentions of the Holy Father.]
= our-father hail-mary glory-be

Lord Jesus, I have walked with Thee only a little way. Let me not go home the same. When my own cross comes, help me to carry it; and bring me at last to Thy Resurrection. Amen.`,
  }
);
