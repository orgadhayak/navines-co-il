import type { PublicLocale } from "@/i18n/locales";

type Section = { title: string; text: string };
type Page = { title: string; description: string; intro: string; sections: Section[] };
export type OmnichannelCopy = {
  service: Page;
  article: Page;
  caseTitle: string;
  caseText: string;
  caseLink: string;
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  cta: string;
  ctaText: string;
  message: string;
  email: string;
  guide: string;
  serviceLink: string;
  languages: string;
};

export const omnichannelCopy: Record<PublicLocale, OmnichannelCopy> = {
  de: {
    service: {
      title: "KI für Kundenservice und Vertrieb über alle Kanäle",
      description: "Navines verbindet WhatsApp, Instagram, Messenger und Website mit gemeinsamem Geschäftswissen und zentraler Bearbeitung. Kostenlose Erstberatung.",
      intro: "Ihre Kunden schreiben auf unterschiedlichen Wegen. Ihr Team braucht einen gemeinsamen Wissensstand und klare Zuständigkeiten. Wir entwickeln ein System, das Fragen beantwortet, bei der Produktauswahl hilft und Gespräche bei Bedarf an Menschen übergibt.",
      sections: [
        { title: "Bestehende Kanäle sinnvoll verbinden", text: "Für Onlineshops, Marken und Dienstleister mit Anfragen über WhatsApp, Instagram, Facebook Messenger und die Website. Wir prüfen Konten, Berechtigungen und verfügbare Schnittstellen. Nicht jeder Kanal unterstützt dieselben Funktionen; die bestätigten Verbindungen werden im Projektumfang festgehalten." },
        { title: "Beraten, ohne Informationen zu erfinden", text: "Das System kann Bedürfnisse klären, Produkte erklären und passende Seiten verlinken. Preise und Bestände benötigen eine freigegebene, aktuelle Datenquelle. Bestellinformationen setzen eine geeignete Identitätsprüfung voraus. Stornierungen oder Erstattungen sind getrennte, ausdrücklich freizugebende Vorgänge." },
        { title: "Ein Arbeitsbereich für das Team", text: "Wir planen eine Gesprächsübersicht mit Zuständigkeit, Status und nächstem Schritt. Bei einer Übergabe erhält der Mitarbeiter den relevanten Kontext, während die automatische Antwort pausiert. Gespräche verschiedener Kanäle werden nicht allein aufgrund eines gleichen Namens zusammengeführt." },
        { title: "Kontrolliert starten und weiterentwickeln", text: "Nach der kostenlosen Erstberatung folgen Wissensaufbereitung, Berechtigungskonzept, Pilot und schrittweise Einführung. Neue Fragen zeigen möglichen Verbesserungsbedarf; Änderungen werden fachlich geprüft. Entwicklung, Wartung sowie Nachrichten- und Modellkosten werden getrennt vereinbart. Verkaufssteigerungen oder fehlerfreie Antworten werden nicht garantiert." },
      ],
    },
    article: {
      title: "Kundenservice und Vertrieb verbinden: ein Leitfaden für mehrere Kanäle",
      description: "So planen Sie gemeinsame Wissensquellen, menschliche Übergaben und sichere Abläufe für WhatsApp, Instagram, Messenger und Ihre Website. Mit Bumpers als Praxisbeispiel.",
      intro: "Eine schnelle Antwort ist wenig wert, wenn auf Instagram andere Lieferbedingungen stehen als im Websitechat. Ein gemeinsames System soll deshalb nicht einfach mehr Nachrichten erzeugen, sondern verlässliche Informationen und nachvollziehbare Bearbeitung ermöglichen.",
      sections: [
        { title: "1. Mit den tatsächlichen Anfragen beginnen", text: "Sammeln Sie typische Fragen vor und nach dem Kauf, ohne vertrauliche Gespräche ungeschützt weiterzugeben. Trennen Sie Produktberatung, Lieferauskunft, Beschwerden und sensible Änderungen. Legen Sie fest, was automatisiert beantwortet werden darf und wann ein Mitarbeiter übernimmt." },
        { title: "2. Eine verbindliche Quelle je Thema festlegen", text: "Bestimmen Sie Verantwortliche für Katalog, Versandregeln und Serviceabläufe. Widersprechen sich Quellen, braucht es eine Prüfung statt einer frei erfundenen Antwort. Kundennachrichten dürfen nicht automatisch zu Unternehmensrichtlinien werden. Auch ein gepflegter Wissensbestand verhindert nicht jeden Fehler." },
        { title: "3. Verkauf und Kontozugriff trennen", text: "Ein mögliches Testszenario: Ein Interessent fragt nach einer Produkteigenschaft. Das System erklärt bestätigte Angaben oder fragt beim Team nach. Möchte er später eine persönliche Bestellung ändern, sind Identitätsprüfung und gesonderte Berechtigungen erforderlich. Dieses Szenario ist keine veröffentlichte Kundenaussage." },
        { title: "4. Übergaben und Ausfälle testen", text: "Prüfen Sie den ausdrücklichen Wunsch nach einem Menschen, fehlende Daten, widersprüchliche Richtlinien und eine unterbrochene Verbindung. Definieren Sie, wie die Automatik pausiert, wer die Anfrage übernimmt und was außerhalb der Geschäftszeiten angezeigt wird." },
        { title: "5. Rechte, Datenschutz und Kosten vorab klären", text: "Prüfen Sie die Bedingungen jedes Kanals, erforderliche Einwilligungen, rollenbezogene Zugriffe sowie Aufbewahrung und Löschung. Ein verbundenes Konto ist keine pauschale Erlaubnis für Werbung. Plattformfreigaben, Funktionsumfang und laufende Fremdkosten müssen vor der Einführung geklärt sein." },
        { title: "6. Nutzen anhand einer Ausgangslage messen", text: "Beginnen Sie mit einem Kanal und wenigen Anliegen. Vergleichen Sie offene Anfragen, Wartezeit auf Mitarbeiter und korrigierte Antworten mit dem bisherigen Ablauf. Verkäufe lassen sich nur bei geeigneter, erlaubter Messung zuordnen; nicht jeder Kauf ist ein Erfolg des Bots. Erweitern Sie erst nach Prüfung der Ergebnisse." },
      ],
    },
    caseTitle: "Bumpers: ein Projekt von Navines",
    caseText: "Für Bumpers haben wir WhatsApp, Instagram, Facebook Messenger und die Website mit einem gemeinsamen Wissenssystem und zentraler Verwaltung verbunden. Die Darstellung erfolgt mit Zustimmung des Kunden. Marke und Website gehören Bumpers. Der öffentliche Link gewährt keinen Zugang zur internen Verwaltung; Kundengespräche und Geschäftsergebnisse bleiben privat.",
    caseLink: "Öffentliche Website von Bumpers", faqTitle: "Häufige Fragen",
    faqs: [
      { question: "Muss unsere bestehende Website ersetzt werden?", answer: "Nicht grundsätzlich. Wir prüfen vorhandene Systeme und genehmigte Anbindungsmöglichkeiten. Ein Austausch wird nur bei begründetem Bedarf vereinbart." },
      { question: "Lernt das System automatisch aus jeder Nachricht?", answer: "Nein. Neue Fragen können Wissenslücken sichtbar machen. Verbindliche Antworten und Richtlinien benötigen eine geprüfte Quelle und Freigabe." },
      { question: "Kann ein Mitarbeiter jederzeit übernehmen?", answer: "Die Übergabe wird als eigener Ablauf geplant: Auslöser, Zuständigkeit, Kontext und Pausierung der Automatik. Verfügbarkeit und Reaktionszeiten richten sich nach Ihrem Team." },
    ],
    cta: "Kostenlose Erstberatung", ctaText: "Senden Sie Ihre Website, die genutzten Kanäle und eine häufige Frage. Gemeinsam klären wir einen sinnvollen ersten Schritt, ohne Verpflichtung und ohne Zugangsdaten.", message: "Hallo Navines, ich möchte eine kostenlose Erstberatung zu einem kanalübergreifenden KI-System für Kundenservice und Vertrieb. Unsere Website und Kanäle: ", email: "Anfrage per E-Mail", guide: "Leitfaden lesen", serviceLink: "System für unser Unternehmen planen", languages: "Sprachen",
  },
  fr: {
    service: {
      title: "Un système d’IA pour le service client et la vente sur tous vos canaux",
      description: "Reliez WhatsApp, Instagram, Messenger et votre site à une base de connaissances commune et un espace de suivi. Première consultation gratuite avec Navines.",
      intro: "Vos clients vous contactent sur plusieurs canaux. Votre équipe doit pouvoir leur répondre avec les mêmes informations et reprendre une conversation au bon moment. Nous concevons un système adapté à votre activité, pour conseiller avant l’achat et accompagner après la commande.",
      sections: [
        { title: "Connecter les canaux réellement utiles", text: "Boutiques en ligne, marques et prestataires peuvent centraliser leurs demandes WhatsApp, Instagram, Facebook Messenger et celles du site. Nous vérifions les comptes, autorisations et interfaces disponibles. Les possibilités diffèrent selon les plateformes : seules les connexions validées entrent dans le périmètre convenu." },
        { title: "Conseiller avec des informations vérifiées", text: "Le système peut préciser le besoin, expliquer un produit et orienter vers une page pertinente. Prix et stocks nécessitent une source autorisée et à jour. Les données personnelles d’une commande demandent une vérification d’identité adaptée. Annulations et remboursements restent des opérations distinctes, soumises à autorisation." },
        { title: "Un espace commun pour l’équipe", text: "Nous définissons une vue des conversations avec responsable, statut et prochaine action. Le passage à un conseiller transmet le contexte utile et suspend la réponse automatique. Deux personnes portant le même nom ne doivent jamais être assimilées sans vérification entre les canaux." },
        { title: "Déployer progressivement", text: "Après un premier échange gratuit : organisation des connaissances, définition des accès, pilote et mise en service par étapes. Les nouvelles questions peuvent suggérer des mises à jour, qui restent soumises à validation. Développement, maintenance et frais des fournisseurs sont précisés séparément. Aucun volume de ventes ni absence totale d’erreurs n’est garanti." },
      ],
    },
    article: {
      title: "Service client et vente : organiser une conversation cohérente sur plusieurs canaux",
      description: "Un guide pour relier les canaux à des sources fiables, organiser le relais humain et mesurer le service rendu. Avec le projet Bumpers réalisé par Navines.",
      intro: "Répondre vite ne suffit pas si les conditions de livraison changent entre Instagram et le site. Un dispositif multicanal utile repose sur des connaissances cohérentes, des responsabilités identifiées et la possibilité de passer facilement à un conseiller.",
      sections: [
        { title: "1. Partir des demandes des clients", text: "Recensez les questions fréquentes avant et après l’achat, sans partager de conversations confidentielles sans précaution. Distinguez conseil produit, livraison, réclamation et modification sensible. Chaque catégorie doit avoir une règle de réponse et un point de transfert à l’équipe." },
        { title: "2. Définir une source de référence", text: "Attribuez un responsable au catalogue, aux règles de livraison et aux procédures de service. Quand deux documents se contredisent, le système doit demander une vérification plutôt que choisir arbitrairement. Une affirmation d’un client ne devient pas automatiquement une règle de l’entreprise. Une base soignée ne supprime pas tout risque d’erreur." },
        { title: "3. Séparer conseil commercial et accès au compte", text: "Exemple de test, et non témoignage client : une personne demande si un produit répond à son besoin. Le système utilise les caractéristiques confirmées ou transmet la question. Pour modifier ensuite une commande personnelle, l’identité et les autorisations doivent être contrôlées dans un processus distinct." },
        { title: "4. Tester le relais humain et les incidents", text: "Testez une demande explicite de conseiller, une information manquante, une contradiction et une connexion indisponible. Décidez qui reprend la conversation, comment l’automatisation se suspend et quel message est présenté en dehors des horaires de l’équipe." },
        { title: "5. Clarifier les accès et les coûts", text: "Vérifiez les règles de chaque plateforme, les consentements nécessaires, les droits par rôle, la durée de conservation et la suppression. Connecter un compte n’autorise pas toute prospection. Les validations externes et les coûts des messages ou modèles doivent être expliqués avant le lancement." },
        { title: "6. Mesurer avant d’étendre", text: "Commencez avec un canal et quelques types de demandes. Comparez les demandes non résolues, l’attente d’un conseiller et les réponses corrigées avec la situation initiale. Le suivi commercial exige une mesure autorisée et pertinente ; toute commande ne peut pas être attribuée au robot. Étendez le périmètre selon les constats." },
      ],
    },
    caseTitle: "Bumpers : un exemple de réalisation",
    caseText: "Pour Bumpers, nous avons relié WhatsApp, Instagram, Facebook Messenger et le site à un moteur de connaissances et une gestion centralisés. Ce projet est présenté avec l’accord du client. La marque et le site appartiennent à Bumpers. Le lien public ne donne pas accès à l’administration ; nous ne publions ni conversations privées ni résultats commerciaux.",
    caseLink: "Voir le site public de Bumpers", faqTitle: "Questions fréquentes",
    faqs: [
      { question: "Faut-il remplacer notre site actuel ?", answer: "Pas nécessairement. Nous évaluons les systèmes existants et les connexions autorisées. Un remplacement ne se décide que si un besoin réel est établi et accepté." },
      { question: "L’IA apprend-elle de chaque message ?", answer: "Non. Les questions peuvent révéler des lacunes, mais les connaissances et procédures de référence nécessitent une source vérifiée et une validation." },
      { question: "Un conseiller peut-il reprendre la conversation ?", answer: "Le relais fait partie de la conception : déclenchement, responsable, contexte transmis et suspension de l’automatisation. Les délais dépendent de l’organisation de votre équipe." },
    ],
    cta: "Premier échange gratuit", ctaText: "Envoyez l’adresse de votre site, vos canaux actifs et une question récurrente. Nous définirons ensemble une première étape, sans engagement ni partage de mots de passe.", message: "Bonjour Navines, je souhaite un premier échange gratuit sur un système d’IA multicanal pour le service client et la vente. Notre site et nos canaux : ", email: "Écrire par e-mail", guide: "Lire le guide", serviceLink: "Concevoir notre système", languages: "Langues",
  },
  ar: {
    service: {
      title: "نظام ذكاء اصطناعي لخدمة العملاء والمبيعات عبر قنواتكم",
      description: "نربط واتساب وإنستغرام وماسنجر وموقعكم بمعرفة موحدة وإدارة مركزية للمحادثات. تعرّفوا إلى مشروع بامبرز واحجزوا استشارة أولية مجانية.",
      intro: "يتواصل العميل من القناة التي تناسبه، ويحتاج فريقكم إلى معلومات متسقة ومسار واضح لمتابعة الطلب. نطوّر نظاماً يساعد في اختيار المنتجات والإجابة عن الأسئلة، مع إحالة المحادثة إلى موظف عندما تستدعي الحالة ذلك.",
      sections: [
        { title: "ربط القنوات المناسبة لعملكم", text: "للإتجار الإلكتروني والعلامات التجارية ومقدمي الخدمات الذين يستقبلون طلبات عبر واتساب وإنستغرام وفيسبوك ماسنجر والموقع. نتحقق من الحسابات والصلاحيات وواجهات الربط المتاحة. تختلف الإمكانات بين المنصات، ونحدد النطاق وفق الاتصالات التي ثبتت إمكانية تنفيذها." },
        { title: "مساعدة العميل بمعلومات معتمدة", text: "يمكن للنظام توضيح الاحتياج وشرح خصائص المنتج والإحالة إلى الصفحة المناسبة. الأسعار والمخزون يحتاجان إلى مصدر مصرح به ومحدّث. عرض بيانات طلب شخصي يتطلب التحقق المناسب من الهوية، أما الإلغاء والاسترداد فعمليات منفصلة تستلزم صلاحيات وموافقة محددتين." },
        { title: "مكان واحد للمتابعة والمسؤوليات", text: "نصمم عرضاً للمحادثات يوضح المسؤول والحالة والخطوة التالية. عند الانتقال إلى الموظف، يُنقل السياق اللازم ويتوقف الرد الآلي. لا ندمج محادثات قنوات مختلفة لمجرد تشابه الاسم، ولا نكشف سجل عميل لشخص آخر." },
        { title: "إطلاق تدريجي وتحسين تحت إشراف", text: "نبدأ باستشارة مجانية ثم تنظيم المعرفة والصلاحيات وتجربة محدودة قبل التوسع. قد تكشف الأسئلة الجديدة نقصاً في المعرفة، لكن تحديث السياسات يحتاج إلى مراجعة واعتماد. نفصل تكلفة التطوير والصيانة عن تكاليف مزودي الرسائل والنماذج. لا نضمن زيادة محددة في المبيعات أو إجابات خالية تماماً من الأخطاء." },
      ],
    },
    article: {
      title: "كيف توحّدون خدمة العملاء والمبيعات عبر واتساب والموقع والشبكات الاجتماعية؟",
      description: "دليل عملي لتنظيم المعرفة وتسليم المحادثات للموظفين وضبط الصلاحيات وقياس الخدمة عبر القنوات، مع مثال من مشروع بامبرز.",
      intro: "سرعة الرد وحدها لا تكفي إذا تلقى العميل سياسة شحن مختلفة في إنستغرام وفي الموقع. القيمة الحقيقية للنظام متعدد القنوات هي وضوح المعلومات والمسؤوليات وإمكانية الوصول إلى إنسان عند الحاجة.",
      sections: [
        { title: "١. ابدؤوا بالأسئلة الفعلية", text: "اجمعوا أنواع الأسئلة المتكررة قبل الشراء وبعده، دون مشاركة محادثات سرية بشكل غير آمن. افصلوا الاستفسار عن منتج عن شكوى أو تعديل حساس في طلب. حددوا ما يمكن للنظام الإجابة عنه، وما يجب تحويله إلى الفريق." },
        { title: "٢. حددوا مرجعاً معتمداً لكل موضوع", text: "عيّنوا مسؤولاً عن الكتالوج وسياسة الشحن وإجراءات الخدمة. إذا تعارضت المصادر، تُحال الحالة للمراجعة بدلاً من اختلاق جواب. كلام العميل لا يتحول تلقائياً إلى سياسة للشركة. وحتى المعرفة المنظّمة لا تمنع كل خطأ، لذلك يلزم مسار للتصحيح." },
        { title: "٣. افصلوا الإرشاد عن التصرف في الحساب", text: "مثال تخطيطي وليس اقتباساً من عميل: يسأل متسوق عن ملاءمة منتج، فيستخدم النظام المواصفات المؤكدة أو يطلب مساعدة الفريق. إذا أراد لاحقاً تعديل طلب شخصي، يلزم التحقق من الهوية والصلاحيات ضمن إجراء مستقل." },
        { title: "٤. اختبروا الانتقال إلى الموظف والأعطال", text: "اختبروا طلب التحدث إلى إنسان، ونقص المعلومات، وتعارض التعليمات، وانقطاع الاتصال. اتفقوا على من يتولى المحادثة، وكيف يتوقف الرد الآلي، وماذا يرى العميل خارج ساعات عمل الفريق." },
        { title: "٥. وضّحوا الخصوصية والتكاليف", text: "راجعوا شروط كل منصة والموافقات اللازمة للتسويق، وصلاحيات الموظفين وفترات الاحتفاظ بالبيانات وحذفها. ربط الحساب ليس تفويضاً عاماً لإرسال الإعلانات. تُوضّح الموافقات الخارجية وتكاليف الرسائل والنماذج قبل التنفيذ." },
        { title: "٦. قيسوا الفائدة قبل التوسع", text: "ابدؤوا بقناة واحدة وعدد محدود من أنواع الطلبات. قارنوا الطلبات غير المحلولة ومدة انتظار الموظف والإجابات المصححة بالوضع السابق. قياس الأثر على البيع يحتاج إلى بيانات مصرح بها، ولا يجوز نسب كل عملية شراء إلى النظام. وسّعوا العمل بناءً على النتائج الفعلية." },
      ],
    },
    caseTitle: "بامبرز: مثال من أعمال نافينس إسرائيل",
    caseText: "طوّرنا لبامبرز Bumpers نظاماً يربط واتساب وإنستغرام وفيسبوك ماسنجر والموقع بمعرفة وإدارة مركزيتين. نعرض المشروع بموافقة العميل. العلامة والموقع ملك لبامبرز، والرابط يعرض الموقع العام وليس لوحة الإدارة الداخلية. لا ننشر محادثات العملاء أو نتائج تجارية خاصة.",
    caseLink: "زيارة موقع بامبرز العام", faqTitle: "أسئلة شائعة",
    faqs: [
      { question: "هل يجب استبدال موقعنا الحالي؟", answer: "ليس بالضرورة. نراجع الأنظمة القائمة وإمكانات الربط المصرح بها، ولا يُتفق على الاستبدال إلا عند وجود حاجة حقيقية." },
      { question: "هل يتعلم النظام تلقائياً من كل رسالة؟", answer: "لا. قد تساعد الأسئلة في اكتشاف نقص في المعرفة، لكن تحديث الإجابات والسياسات يحتاج إلى مصدر موثوق واعتماد من جهة مسؤولة في العمل." },
      { question: "هل يستطيع الموظف استلام المحادثة؟", answer: "نعم، نحدد مسبقاً أسباب التحويل والمسؤول والسياق المطلوب وكيفية إيقاف الأتمتة. توافر الموظفين وسرعة استجابتهم يتبعان تنظيم فريقكم." },
    ],
    cta: "استشارة أولية مجانية", ctaText: "أرسلوا رابط موقعكم والقنوات المستخدمة وسؤالاً يتكرر لدى العملاء. سنحدد معاً خطوة أولى مناسبة دون التزام أو إرسال كلمات مرور.", message: "مرحباً، أود استشارة أولية مجانية حول نظام ذكاء اصطناعي لخدمة العملاء والمبيعات عبر القنوات. موقعنا وقنواتنا: ", email: "تواصلوا بالبريد الإلكتروني", guide: "قراءة الدليل", serviceLink: "تخطيط نظام مناسب لعملنا", languages: "اللغات",
  },
  jp: {
    service: {
      title: "顧客対応と販売支援をつなぐマルチチャネルAIシステム",
      description: "WhatsApp、Instagram、Messenger、Webサイトを共通の業務知識と対応管理につなぎます。NavinesによるBumpersの事例と無料の初回相談をご案内します。",
      intro: "お問い合わせの窓口が違っても、お客様に伝える情報は一貫しているべきです。商品選びの相談から購入後の質問、担当者への引き継ぎまで、業務に合わせた仕組みを構築します。",
      sections: [
        { title: "必要な窓口を、既存の業務につなぐ", text: "ECサイト、ブランド、サービス事業者向けに、WhatsApp、Instagram、Facebook Messenger、Webサイトの連携を設計します。事業用アカウント、権限、利用できるAPIを事前に確認します。各プラットフォームでできることは異なるため、実現可能性を確認した範囲を合意します。" },
        { title: "根拠のある情報で購入を支援", text: "用途の確認、商品の違いの説明、適切なページへの案内を設計できます。価格や在庫には、許可された最新の情報源が必要です。個人の注文情報には本人確認を行い、キャンセルや返金は別の権限と承認を必要とする処理として扱います。" },
        { title: "担当者が状況を追える管理画面", text: "会話、担当者、対応状況、次の作業を整理します。人に引き継ぐときは必要な経緯を伝え、自動応答を停止する流れを定義します。別チャネルの同姓同名の利用者を同一人物とみなしたり、権限なく履歴を共有したりしません。" },
        { title: "小さく始め、確認しながら改善", text: "無料の初回相談後に、知識の整理、権限設計、試験導入、段階的な公開を進めます。新しい質問は改善候補になりますが、業務ルールの更新には確認と承認が必要です。開発・保守費用と外部のメッセージ・モデル利用料は分けて説明します。売上向上や無誤回答を保証するものではありません。" },
      ],
    },
    article: {
      title: "複数の窓口で一貫した顧客対応を実現するには",
      description: "WhatsAppやSNS、Webサイトの対応を共通の知識で支えるための設計ガイド。有人対応、権限、評価方法をBumpersの事例とともに紹介します。",
      intro: "返事が速くても、InstagramとWebサイトで配送条件が違えば信頼は損なわれます。窓口をつなぐ際は、回答の一貫性、対応責任、担当者への引き継ぎを中心に設計することが大切です。",
      sections: [
        { title: "1. 実際の問い合わせを分類する", text: "購入前と購入後によくある質問を整理します。機密の会話を安全でない方法で共有する必要はありません。商品相談、配送確認、苦情、重要な注文変更を分け、自動で答えてよい範囲と人が判断する範囲を決めます。" },
        { title: "2. 各情報の正式な出典を決める", text: "商品カタログ、配送方針、対応手順ごとに管理責任者を置きます。出典が矛盾する場合は確認に回し、都合のよい答えを生成させません。利用者の発言がそのまま会社の方針になることも避けます。知識を整備しても、誤りを修正する仕組みは必要です。" },
        { title: "3. 商品案内と個人情報へのアクセスを分ける", text: "設計上の例として、商品が用途に合うかという質問には確認済みの仕様で答え、不明点は担当者に確認します。その後に個別の注文変更を求められた場合は、本人確認と別の権限チェックが必要です。これは実際の顧客会話の引用ではありません。" },
        { title: "4. 引き継ぎと障害時の動きを試す", text: "担当者を希望する発言、情報不足、規定の矛盾、接続障害をテストします。誰が対応を引き受けるか、自動応答をどう止めるか、営業時間外に何を案内するかを事前に定義します。" },
        { title: "5. 権限、保存期間、費用を確認する", text: "各プラットフォームの条件、必要な同意、役割別のアクセス権、データの保存と削除を確認します。接続済みのアカウントがあるだけでは、自由に広告を送れるわけではありません。外部サービスの承認や継続費用も導入前に整理します。" },
        { title: "6. 導入前と比べて評価する", text: "最初は一つの窓口と少数の問い合わせ分類で始めます。未解決件数、有人対応までの待ち時間、修正された回答を従来の運用と比較します。売上への寄与には適切で許可された計測が必要で、すべての購入をAIの成果とはみなしません。確認した結果をもとに拡張します。" },
      ],
    },
    caseTitle: "Bumpers向けの開発事例",
    caseText: "NavinesはBumpers向けに、WhatsApp、Instagram、Facebook Messenger、Webサイトを共通の知識基盤と管理環境につなぐシステムを構築しました。お客様の許可を得て紹介しています。ブランドとサイトはBumpersに帰属します。公開サイトのリンクから内部管理画面にはアクセスできず、私的な会話や業績データは公開していません。",
    caseLink: "Bumpersの公開サイト", faqTitle: "よくある質問",
    faqs: [
      { question: "既存のサイトを作り直す必要がありますか？", answer: "必ずしも必要ではありません。既存システムと許可された連携方法を調べ、必要性が確認され合意された場合にのみ置き換えを検討します。" },
      { question: "届いたメッセージをすべて自動で学習しますか？", answer: "いいえ。質問から知識の不足を見つけることはできますが、正式な回答や方針を更新するには情報源の確認と業務上の承認が必要です。" },
      { question: "担当者に会話を引き継げますか？", answer: "引き継ぎ条件、担当、必要な経緯、自動応答の停止を設計します。有人対応の時間帯や速度は、お客様のチーム体制によります。" },
    ],
    cta: "無料の初回相談", ctaText: "サイトのURL、利用中の窓口、よくある質問をお知らせください。契約の義務はなく、パスワードも不要です。最初に取り組む範囲を一緒に整理します。", message: "Navinesへ。マルチチャネルAIによる顧客対応と販売支援について無料の初回相談を希望します。サイトと利用中の窓口：", email: "メールで相談", guide: "設計ガイドを読む", serviceLink: "自社に合うシステムを相談", languages: "言語",
  },
  hi: {
    service: {
      title: "ग्राहक सेवा और बिक्री के लिए एक साझा AI प्रणाली",
      description: "WhatsApp, Instagram, Messenger और वेबसाइट को साझा व्यावसायिक जानकारी और बातचीत के प्रबंधन से जोड़ें। Navines के साथ शुरुआती सलाह निःशुल्क है।",
      intro: "ग्राहक अलग-अलग माध्यमों से संपर्क करते हैं, लेकिन उन्हें मिलने वाली जानकारी एक जैसी होनी चाहिए। हम आपके व्यवसाय के अनुसार ऐसी प्रणाली बनाते हैं जो उत्पाद चुनने में मदद करे, सवालों के जवाब दे और ज़रूरत पड़ने पर बातचीत आपकी टीम को सौंप दे।",
      sections: [
        { title: "ज़रूरी माध्यमों को मौजूदा कामकाज से जोड़ें", text: "यह सेवा ऑनलाइन दुकानों, ब्रांड और सेवा प्रदाताओं के लिए है जिन्हें WhatsApp, Instagram, Facebook Messenger और वेबसाइट पर पूछताछ मिलती है। पहले व्यावसायिक खातों, अनुमतियों और उपलब्ध इंटरफ़ेस की जाँच होती है। हर प्लेटफ़ॉर्म की क्षमताएँ अलग हैं; काम का दायरा केवल पुष्टि किए गए कनेक्शन के अनुसार तय होता है।" },
        { title: "सत्यापित जानकारी से खरीद में मदद", text: "प्रणाली ग्राहक की ज़रूरत समझने, उत्पादों का अंतर बताने और सही पेज तक पहुँचाने में मदद कर सकती है। कीमत और स्टॉक के लिए अधिकृत, ताज़ा स्रोत चाहिए। निजी ऑर्डर की जानकारी देने से पहले उचित पहचान जाँच ज़रूरी है। रद्द करना या रकम लौटाना अलग प्रक्रिया है, जिसके लिए अलग अनुमति चाहिए।" },
        { title: "टीम के लिए एक साझा कार्यक्षेत्र", text: "बातचीत, ज़िम्मेदार सदस्य, स्थिति और अगले कदम को एक जगह देखने की व्यवस्था बनाई जाती है। कर्मचारी के संभालने पर ज़रूरी संदर्भ मिलता है और स्वचालित जवाब रोका जाता है। अलग माध्यमों पर एक जैसा नाम होने से दो ग्राहकों की बातचीत नहीं जोड़ी जाती।" },
        { title: "छोटे परीक्षण से शुरुआत, समीक्षा के साथ विस्तार", text: "निःशुल्क शुरुआती बातचीत के बाद जानकारी, पहुँच के अधिकार, परीक्षण और चरणबद्ध शुरुआत तय होती है। नए सवाल सुधार का संकेत दे सकते हैं, लेकिन नीतियाँ समीक्षा और स्वीकृति के बाद बदलती हैं। विकास और रखरखाव की लागत, संदेश और मॉडल प्रदाताओं की फीस से अलग बताई जाती है। निश्चित बिक्री वृद्धि या पूरी तरह त्रुटिरहित जवाब का वादा नहीं किया जाता।" },
      ],
    },
    article: {
      title: "कई माध्यमों पर ग्राहक सेवा और बिक्री को एक साथ कैसे व्यवस्थित करें",
      description: "साझा जानकारी, कर्मचारी को बातचीत सौंपने, अनुमतियों और परिणामों की समीक्षा की व्यावहारिक मार्गदर्शिका। साथ में Navines का Bumpers प्रोजेक्ट।",
      intro: "तेज़ जवाब देना पर्याप्त नहीं है, अगर Instagram और वेबसाइट पर डिलीवरी की शर्तें अलग बताई जाएँ। कई माध्यमों को जोड़ने का उद्देश्य भरोसेमंद जानकारी, स्पष्ट ज़िम्मेदारी और ज़रूरत पर इंसान तक आसान पहुँच होना चाहिए।",
      sections: [
        { title: "1. वास्तविक सवालों से शुरुआत करें", text: "खरीद से पहले और बाद के आम सवालों की सूची बनाएँ। गोपनीय बातचीत असुरक्षित तरीके से साझा न करें। उत्पाद सलाह, डिलीवरी, शिकायत और संवेदनशील बदलावों को अलग रखें। तय करें कि प्रणाली कहाँ जवाब दे सकती है और कहाँ कर्मचारी की ज़रूरत है।" },
        { title: "2. हर विषय का मान्य स्रोत तय करें", text: "कैटलॉग, डिलीवरी नियम और सेवा प्रक्रिया के लिए ज़िम्मेदार व्यक्ति तय करें। स्रोतों में विरोध होने पर अनुमान लगाने के बजाय जाँच होनी चाहिए। ग्राहक का कोई कथन अपने आप कंपनी की नीति नहीं बनना चाहिए। अच्छी जानकारी होने के बावजूद गलतियाँ पकड़ने और सुधारने का तरीका ज़रूरी है।" },
        { title: "3. सलाह और खाते की कार्रवाई अलग रखें", text: "एक काल्पनिक परीक्षण में ग्राहक पूछता है कि कोई उत्पाद उसकी ज़रूरत के अनुकूल है या नहीं। प्रणाली पुष्ट जानकारी देती है या टीम से पूछती है। बाद में निजी ऑर्डर बदलने का अनुरोध आए तो पहचान और अलग अनुमतियों की जाँच होती है। यह किसी वास्तविक ग्राहक की बातचीत का उद्धरण नहीं है।" },
        { title: "4. मानवीय सहायता और विफलता की जाँच करें", text: "कर्मचारी से बात करने की माँग, अधूरी जानकारी, विरोधी नियम और कनेक्शन बंद होने जैसी स्थितियाँ जाँचें। कौन बातचीत संभालेगा, स्वचालन कैसे रुकेगा और कार्यालय के समय के बाहर क्या बताया जाएगा, यह पहले तय करें।" },
        { title: "5. पहुँच, गोपनीयता और लागत स्पष्ट करें", text: "हर प्लेटफ़ॉर्म के नियम, ज़रूरी सहमति, भूमिका के अनुसार अधिकार और डेटा रखने या मिटाने की अवधि जाँचें। खाता जुड़ा होना असीमित प्रचार भेजने की अनुमति नहीं है। बाहरी मंज़ूरी और संदेश या मॉडल की चालू लागत शुरुआत से पहले समझनी चाहिए।" },
        { title: "6. विस्तार से पहले उपयोगिता मापें", text: "एक माध्यम और कुछ प्रकार की पूछताछ से शुरुआत करें। अनसुलझे मामलों, कर्मचारी तक पहुँचने के समय और सुधारे गए जवाबों की तुलना पुराने कामकाज से करें। बिक्री का प्रभाव मापने के लिए उपयुक्त और अधिकृत डेटा चाहिए; हर खरीद को बॉट की उपलब्धि न मानें। वास्तविक निष्कर्षों के आधार पर दायरा बढ़ाएँ।" },
      ],
    },
    caseTitle: "Bumpers के लिए बनाया गया समाधान",
    caseText: "Navines ने Bumpers के लिए WhatsApp, Instagram, Facebook Messenger और वेबसाइट को साझा जानकारी तथा केंद्रीय प्रबंधन से जोड़ने वाली प्रणाली बनाई। यह उदाहरण ग्राहक की अनुमति से प्रकाशित है। ब्रांड और वेबसाइट Bumpers के हैं। सार्वजनिक लिंक से आंतरिक प्रबंधन प्रणाली नहीं खुलती; निजी बातचीत या व्यावसायिक परिणाम प्रकाशित नहीं किए गए हैं।",
    caseLink: "Bumpers की सार्वजनिक वेबसाइट", faqTitle: "आम सवाल",
    faqs: [
      { question: "क्या मौजूदा वेबसाइट बदलनी होगी?", answer: "ज़रूरी नहीं। हम मौजूदा प्रणालियों और अधिकृत कनेक्शन की जाँच करते हैं। वास्तविक आवश्यकता और सहमति होने पर ही बदलाव तय किया जाता है।" },
      { question: "क्या हर संदेश से अपने आप सीख होती है?", answer: "नहीं। सवाल जानकारी की कमी दिखा सकते हैं, लेकिन आधिकारिक जवाब और नियम बदलने के लिए सत्यापित स्रोत तथा ज़िम्मेदार व्यक्ति की मंज़ूरी चाहिए।" },
      { question: "क्या कर्मचारी बातचीत संभाल सकता है?", answer: "हाँ। हस्तांतरण की स्थिति, ज़िम्मेदारी, संदर्भ और स्वचालन रोकने का तरीका तय किया जाता है। कर्मचारी की उपलब्धता और जवाब का समय आपकी टीम की व्यवस्था पर निर्भर करते हैं।" },
    ],
    cta: "निःशुल्क शुरुआती सलाह", ctaText: "अपनी वेबसाइट, इस्तेमाल किए जा रहे माध्यम और एक आम सवाल भेजें। बिना किसी बाध्यता या पासवर्ड साझा किए, हम साथ मिलकर पहला कदम तय करेंगे।", message: "नमस्ते Navines, मैं ग्राहक सेवा और बिक्री की बहु-माध्यम AI प्रणाली के बारे में निःशुल्क शुरुआती सलाह चाहता हूँ। हमारी वेबसाइट और माध्यम: ", email: "ईमेल से संपर्क करें", guide: "मार्गदर्शिका पढ़ें", serviceLink: "हमारी प्रणाली की योजना बनाएँ", languages: "भाषाएँ",
  },
  zh: {
    service: {
      title: "连接各个渠道的 AI 客服与销售支持系统",
      description: "将 WhatsApp、Instagram、Messenger 和网站连接到共享业务知识与统一会话管理。了解 Navines 的 Bumpers 项目，预约免费初步咨询。",
      intro: "客户从不同渠道联系您，团队却需要一致的信息和清晰的处理流程。我们按业务需求构建系统，帮助客户了解产品、获得解答，并在需要时顺畅转交人工处理。",
      sections: [
        { title: "连接真正需要的业务渠道", text: "适用于通过 WhatsApp、Instagram、Facebook Messenger 和网站接收咨询的网店、品牌及服务企业。我们先核实企业账号、访问权限和可用接口。各平台的能力不同，项目范围以确认可实现的连接为准，并非默认包含所有功能。" },
        { title: "以可靠信息支持购买决策", text: "系统可以澄清需求、解释产品差异并引导客户访问相关页面。价格和库存必须来自获准使用且及时更新的数据源。个人订单信息需要适当的身份验证，取消订单或退款则属于需要独立权限和审批的操作。" },
        { title: "为团队提供统一的处理视图", text: "规划会话、负责人、状态和下一步操作的管理界面。转交人工时提供必要背景，并暂停自动回复。不同渠道中姓名相同的用户不会因此自动被合并，也不会在未经授权的情况下共享个人记录。" },
        { title: "先试点，再有序扩展", text: "免费初步咨询后，我们整理知识来源与权限，进行试点并分阶段上线。新问题可以提示知识缺口，但业务规则的更新需经过审核。开发维护费用与第三方消息、模型费用分别说明。我们不承诺固定的销售增长，也不保证所有回答都不会出错。" },
      ],
    },
    article: {
      title: "如何让多个渠道的客服与销售保持一致",
      description: "从共享知识到人工接管：梳理多渠道客服的权限、异常处理和效果评估，并了解 Navines 为 Bumpers 构建的系统。",
      intro: "如果 Instagram 和网站上的配送政策不一致，回复再快也难以赢得信任。整合渠道的重点，不只是多回复消息，而是提供可靠的信息、明确责任，并让客户能够在需要时联系到工作人员。",
      sections: [
        { title: "1. 从真实问题出发", text: "整理购买前后常见的问题类型，不必以不安全的方式共享私密对话。区分产品咨询、配送查询、投诉及敏感订单变更。逐类明确自动回复的边界，以及何时必须交给人工判断。" },
        { title: "2. 为每个主题指定权威来源", text: "为产品目录、配送政策和服务流程指定负责人。资料相互矛盾时，应转交核实，而不是生成一个看似合理的答案。客户的说法不能自动成为企业政策。即使知识库维护良好，也仍需检查与纠错机制。" },
        { title: "3. 将产品建议与账户操作分开", text: "一个设计测试场景是：客户询问某款产品是否适合自己的用途，系统依据已确认的规格回答，或向团队求助。若之后要求更改个人订单，就需独立验证身份与权限。这是规划示例，并非真实客户对话的引用。" },
        { title: "4. 测试人工接管与故障流程", text: "测试客户明确要求人工、资料缺失、规则冲突以及接口中断的情况。事先确定谁接手、自动回复如何暂停，以及非工作时间向客户展示什么信息，避免人工和系统同时给出不同答复。" },
        { title: "5. 明确权限、隐私与持续费用", text: "检查各平台条款、必要的营销同意、按角色划分的权限，以及数据保留和删除规则。账号已连接不代表可以任意发送营销消息。外部审批、消息费用和模型费用都应在上线前确认。" },
        { title: "6. 与原有流程比较后再扩展", text: "先选择一个渠道和少量问题类型。比较未解决咨询、人工等待时间和被纠正的回答。评估销售贡献需要合适且获授权的数据，不能把所有订单都归功于机器人。根据实际观察到的结果，逐步增加渠道和场景。" },
      ],
    },
    caseTitle: "Bumpers 项目实例",
    caseText: "Navines 为 Bumpers 构建了将 WhatsApp、Instagram、Facebook Messenger 和网站连接到共享知识与集中管理环境的系统。本项目经客户许可展示。品牌及网站属于 Bumpers。公开链接不是内部管理系统的入口，我们不公开客户私密对话或商业业绩数据。",
    caseLink: "访问 Bumpers 公开网站", faqTitle: "常见问题",
    faqs: [
      { question: "必须更换现有网站吗？", answer: "不一定。我们先评估现有系统及获授权的连接方式。只有在确认实际需要并达成一致后，才考虑替换。" },
      { question: "系统会自动学习每条消息吗？", answer: "不会。问题可以帮助识别知识缺口，但正式答案和业务政策的更新，需要经过信息核实及负责人批准。" },
      { question: "工作人员可以接管会话吗？", answer: "人工接管属于设计内容，包括触发条件、负责人、上下文传递及自动回复的暂停。具体服务时间与响应速度取决于您的团队安排。" },
    ],
    cta: "免费初步咨询", ctaText: "请提供网站地址、正在使用的沟通渠道和一个常见问题。无需承诺购买或提供密码，我们会一起确定适合的第一步。", message: "您好 Navines，我想免费初步咨询用于多渠道客服和销售的 AI 系统。我们的网站和沟通渠道是：", email: "通过邮件联系", guide: "阅读规划指南", serviceLink: "规划适合我们的系统", languages: "语言",
  },
};
