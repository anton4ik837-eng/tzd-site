/* Single source of truth for all site text. Edit this file to update content. */

const INVITE_URL = "https://discord.gg/pVczcAMk8";

const STAFF = [
  {
    name: "Liaxccc",
    handle: "liaxccc",
    roles: ["owner"],
    avatar: "https://cdn.discordapp.com/avatars/546635778097283082/7fa299064c1c49bbc0066339a367f7d7.png?size=128",
  },
  {
    name: "inspektor_domikov",
    handle: "inspektor_domikov",
    roles: ["technical"],
    avatar: "https://cdn.discordapp.com/avatars/998175957103943730/a931f93bcf20be3d8325ab6cccca249e.png?size=128",
  },
  {
    name: "BeeeM",
    handle: "beeem137460",
    roles: ["moderator"],
    avatar: "https://cdn.discordapp.com/avatars/351038569344663555/c0456227c0ea6b1e7129bf4233b355d5.png?size=128",
  },
];

const I18N = {
  ru: {
    nav: { home: "Главная", team: "Состав", rules: "Правила", plans: "Планы", support: "Написать админам", join: "Discord", lang: "EN" },
    support: {
      kicker: "СВЯЗЬ С АДМИНИСТРАЦИЕЙ",
      title: "Написать админам",
      lead: "Вопрос, жалоба или идея — напиши сюда. Админ или модератор возьмёт твоё сообщение в работу и ответит. Ссылка-тикет ниже — сохрани её, чтобы вернуться к ответу.",
      name: "Как к тебе обращаться",
      text: "Твоё сообщение",
      send: "Отправить",
      hint: "Не публикуй в сообщении пароли и личные данные. Ответ придёт по этой же ссылке — просто сохрани её.",
      reply: "Дополнительное сообщение",
      new: "Новое сообщение",
      sent: "Отправлено! Сохрани ссылку ниже — по ней ты увидишь ответ.",
      closed: "Тикет закрыт. Ответа больше не будет.",
    },
    home: {
      kicker: "THEME ZERO DIGIT  ·  OSU! COMMUNITY",
      title: "Меньше шума.\nБольше игры.",
      lead: "Theme Zero Digit — сообщество вокруг osu!: играем, обсуждаем карты, проводим турниры и помогаем друг другу расти. Никакого мусора — только то, что действительно важно.",
      join: "Присоединиться",
      join3d: "ПРИСОЕДИНИТЬСЯ",
      rules: "Смотреть правила",
      notes: [
        { title: "osu! OAuth", text: "Верификация профиля через официальный osu! OAuth." },
        { title: "Турниры и скримы", text: "Регулярные события, объявления и результаты." },
        { title: "Карты и плейстили", text: "Маппинг, обсуждения и роли под твой стиль игры." },
      ],
      footer: "Вступая в сервер, вы соглашаетесь с правилами сообщества.",
    },
    team: {
      kicker: "ADMINISTRATION",
      title: "Состав по ролям",
      lead: "Люди, которые поддерживают сервер, модерируют чаты и проводят события.",
      roles: {
        owner: "Владелец",
        technical: "Технический администратор",
        admin: "Администратор",
        moderator: "Модератор",
        event: "Организатор событий",
        unknown: "Участник",
      },
      hierarchy: "Иерархия ролей",
      groups: [
        {
          title: "Управление / статус",
          items: ["Owner", "Admin", "Moderator", "Event Manager", "Mapper", "Supporter", "Veteran", "Active", "Content Creator", "Server Booster"],
        },
        { title: "Система / боты", items: ["AURA", "RoleLogic"] },
        { title: "Игровые роли osu!", items: ["1-digit … 7-digit", "🟥 / 🟦", "VERIFIED"] },
        { title: "Плейстили", items: ["Multi", "Aim", "Speed", "Jump", "Stream", "Stamina", "Precision", "Slider", "Tech", "Alt", "Reading", "Hidden", "Accuracy player"] },
      ],
    },
    rules: {
      kicker: "SERVER RULES",
      title: "Правила сервера",
      lead: "Добро пожаловать в наше сообщество. Здесь мы общаемся, играем и проводим турниры. Будьте вежливы и уважайте друг друга — так сервер остаётся местом, куда хочется возвращаться.",
      agree: "Вступая в Discord, вы соглашаетесь с правилами сообщества.",
      sections: [
        {
          title: "Строгие запреты",
          items: [
            { t: "Насилие, дискриминация", d: "Запрещены любые проявления насилия, расовой ненависти и сексизма." },
            { t: "NSFW (18+)", d: "Запрещены порнография, эротика, шок-контент и жестокость." },
            { t: "Доксинг", d: "Запрещено раскрывать личные данные без согласия." },
            { t: "Угрозы и травля", d: "Запрещены угрозы, травля и преследование участников." },
            { t: "Незаконный контент", d: "Оружие, наркотики и прочий незаконный контент." },
            { t: "Спам и реклама", d: "Запрещена массовая реклама сторонних ресурсов." },
          ],
        },
        {
          title: "Общение в чатах",
          items: [
            { t: "Уважение", d: "Уважайте всех участников и администрацию." },
            { t: "Мат", d: "Допустим в умеренных количествах, но без оскорблений в адрес других." },
            { t: "Спам и флуд", d: "Запрещены бессмысленные сообщения и спам в чате." },
            { t: "Оффтоп", d: "Пишите в каналы, соответствующие теме." },
            { t: "Личные данные", d: "Не публикуйте частную переписку без согласия собеседника." },
            { t: "Ответственность", d: "Вы несёте ответственность за то, что публикуете." },
          ],
        },
        {
          title: "Игры и турниры",
          items: [
            { t: "Чистность", d: "Не используйте баны сервера и не дискредитируйте сообщество." },
            { t: "Турниры", d: "Правила всегда публикуются заранее в канале объявлений." },
            { t: "Справедливость", d: "При нарушении на турнире награды аннулируются." },
            { t: "Технические проблемы", d: "Администрация не решает вопросы с PK и сторонними модификаторами." },
          ],
        },
        {
          title: "Голосовые каналы",
          items: [
            { t: "Шум", d: "Запрещены крики и помехи, мешающие другим участникам." },
            { t: "Прерывание", d: "Не перебивайте говорящего и не доминируйте в общении." },
            { t: "Voice Changer", d: "Использование разрешено только с разрешения администрации." },
          ],
        },
        {
          title: "Администрация",
          items: [
            { t: "Эксперт-рецензия", d: "Администрация проверяет карты перед публикацией." },
            { t: "Конфиденциальность", d: "Модераторы не разглашают личные переписки." },
            { t: "Обратная связь", d: "Вопросы и предложения направляйте администрации в чат поддержки." },
            { t: "Решения", d: "Решение старшего руководства является окончательным." },
          ],
        },
        {
          title: "Система наказаний",
          items: [
            { t: "Мут (предупреждение)", d: "От 10 минут до 24 часов за нарушение правил." },
            { t: "Варн (time-out)", d: "От 10 минут до 24 часов за повторное нарушение." },
            { t: "Кик (kick)", d: "За повторные нарушения после мута." },
            { t: "Бан (ban)", d: "За грубые нарушения: NSFW, доксинг, угрозы и подобное." },
          ],
        },
      ],
    },
    plans: {
      kicker: "ЧТО ДАЛЬШЕ",
      title: "Планы",
      lead: "Предложения участников, которые администрация приняла и взяла в работу. Появилась идея? Предложи свою боту AURA на сервере — лучшие попадут сюда.",
      by: "Идея от",
      loading: "Загружаем планы…",
      empty: "Пока пусто: принятые предложения появятся здесь после рассмотрения.",
      done: "✅ Реализовано",
    },
  },
  en: {
    nav: { home: "Home", team: "Team", rules: "Rules", plans: "Plans", support: "Message staff", join: "Discord", lang: "RU" },
    support: {
      kicker: "CONTACT THE STAFF",
      title: "Message the staff",
      lead: "A question, report or idea — write it here. An admin or moderator will pick it up and reply. Save the ticket link below to come back to the answer.",
      name: "Your name",
      text: "Your message",
      send: "Send",
      hint: "Don't include passwords or personal data. The reply will appear at this same link — just save it.",
      reply: "Follow-up message",
      new: "New message",
      sent: "Sent! Save the link below to see the reply.",
      closed: "This ticket is closed. No more replies.",
    },
    home: {
      kicker: "THEME ZERO DIGIT  ·  OSU! COMMUNITY",
      title: "Less noise.\nMore play.",
      lead: "Theme Zero Digit is an osu! community: we play, discuss maps, run tournaments and help each other improve. No clutter — only what actually matters.",
      join: "Join the server",
      join3d: "JOIN",
      rules: "Read the rules",
      notes: [
        { title: "osu! OAuth", text: "Profile verification through official osu! OAuth." },
        { title: "Tournaments", text: "Regular events, announcements and results." },
        { title: "Maps & playstyles", text: "Mapping, discussions and roles for your playstyle." },
      ],
      footer: "By joining the server you agree to the community rules.",
    },
    team: {
      kicker: "ADMINISTRATION",
      title: "Team by role",
      lead: "The people who keep the server running, moderate chats and host events.",
      roles: {
        owner: "Owner",
        technical: "Technical Admin",
        admin: "Administrator",
        moderator: "Moderator",
        event: "Event Manager",
        unknown: "Member",
      },
      hierarchy: "Role hierarchy",
      groups: [
        {
          title: "Management / status",
          items: ["Owner", "Admin", "Moderator", "Event Manager", "Mapper", "Supporter", "Veteran", "Active", "Content Creator", "Server Booster"],
        },
        { title: "System / bots", items: ["AURA", "RoleLogic"] },
        { title: "osu! game roles", items: ["1-digit … 7-digit", "🟥 / 🟦", "VERIFIED"] },
        { title: "Playstyles", items: ["Multi", "Aim", "Speed", "Jump", "Stream", "Stamina", "Precision", "Slider", "Tech", "Alt", "Reading", "Hidden", "Accuracy player"] },
      ],
    },
    rules: {
      kicker: "SERVER RULES",
      title: "Server rules",
      lead: "Welcome to our community. Here we talk, play and host tournaments. Be kind and respect each other — that is what keeps this server worth coming back to.",
      agree: "By joining Discord, you agree to the community rules.",
      sections: [
        {
          title: "Strict prohibitions",
          items: [
            { t: "Violence, discrimination", d: "Any violence, racism or sexism is forbidden." },
            { t: "NSFW (18+)", d: "Pornography, erotica, shock content and gore are forbidden." },
            { t: "Doxxing", d: "Sharing personal data without consent is forbidden." },
            { t: "Threats and bullying", d: "Threats, bullying and harassment of members are forbidden." },
            { t: "Illegal content", d: "Weapons, drugs and other illegal content are not allowed." },
            { t: "Spam and ads", d: "Mass advertising of third-party resources is forbidden." },
          ],
        },
        {
          title: "Chat conduct",
          items: [
            { t: "Respect", d: "Respect every member and the administration." },
            { t: "Swearing", d: "Allowed in moderation, never as an insult toward others." },
            { t: "Spam and flooding", d: "Meaningless messages and spam are forbidden." },
            { t: "Off-topic", d: "Post in the channel that matches the topic." },
            { t: "Private messages", d: "Do not share private conversations without consent." },
            { t: "Responsibility", d: "You are responsible for what you post." },
          ],
        },
        {
          title: "Games and tournaments",
          items: [
            { t: "Integrity", d: "Do not abuse server bans or discredit the community." },
            { t: "Tournaments", d: "Rules are always published in advance in the announcements channel." },
            { t: "Fair play", d: "Rewards are voided if tournament rules are broken." },
            { t: "Technical issues", d: "The administration does not handle PK or third-party modifiers." },
          ],
        },
        {
          title: "Voice channels",
          items: [
            { t: "Noise", d: "No screaming or noise that disturbs other members." },
            { t: "Interrupting", d: "Do not interrupt speakers or dominate the conversation." },
            { t: "Voice Changer", d: "Only with permission from the administration." },
          ],
        },
        {
          title: "Administration",
          items: [
            { t: "Expert review", d: "The administration reviews maps before publishing." },
            { t: "Confidentiality", d: "Moderators do not disclose private conversations." },
            { t: "Feedback", d: "Send questions and suggestions to the support chat." },
            { t: "Decisions", d: "The senior staff decision is final." },
          ],
        },
        {
          title: "Moderation actions",
          items: [
            { t: "Mute (warning)", d: "From 10 minutes to 24 hours for a rule violation." },
            { t: "Warn (time-out)", d: "From 10 minutes to 24 hours for a repeated violation." },
            { t: "Kick", d: "For repeated violations after a mute." },
            { t: "Ban", d: "For severe violations: NSFW, doxxing, threats and similar." },
          ],
        },
      ],
    },
    plans: {
      kicker: "WHAT'S NEXT",
      title: "Plans",
      lead: "Member suggestions the staff accepted and took into work. Got an idea? Suggest it to the AURA bot on the server — the best ones land here.",
      by: "Idea by",
      loading: "Loading plans…",
      empty: "Nothing here yet: accepted suggestions will appear here after review.",
      done: "✅ Implemented",
    },
  },
};
