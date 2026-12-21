import { FAMILY } from "./content";
import type { ReviewStatus } from "./types";

type FamilyStarter = (typeof FAMILY)[number] & { reviewStatus?: ReviewStatus };

export const FAMILY_TRANSLATIONS = {
  en: FAMILY,
  "zh-Hans": [
    {
      title: "先谈孩子的优势",
      say: "我们注意到，您的孩子喜欢__，在__时表现得很好。您在家中观察到孩子有哪些优势和兴趣？",
      avoid: "一开始就列出孩子遇到的困难。",
    },
    {
      title: "了解不同情境中的语言使用",
      say: "您的孩子和不同的人交流时会使用哪些语言？他们喜欢用这些语言谈论、阅读或做些什么？",
      avoid: "把英语水平当作整体能力的衡量标准。",
    },
    {
      title: "了解孩子在家的阅读和故事",
      say: "您的孩子会用其他语言阅读、写字或听故事吗？哪些方面对孩子来说比较容易，哪些比较难？",
      avoid: "认为孩子在英语上的困难，在所有语言中都一样。",
    },
    {
      title: "了解在家里什么方法有帮助",
      say: "在家里，什么方法能帮助孩子安定下来、集中注意力或保持平静？有没有我们也可以在学校尝试的方法？",
      avoid: "认为在学校有效的方法在家里也一定有效，反之亦然。",
    },
    {
      title: "描述一个具体时刻，听听家人的看法",
      say: "在__时，我们注意到__。我们尝试了__，之后出现了这些变化。您在家里也有类似的观察吗？还是情况有所不同？",
      avoid: "根据一次课堂观察就给孩子贴标签或下结论。",
    },
    {
      title: "留出时间听取疑问和担忧",
      say: "关于学校，您或孩子有什么担心的事情吗？您希望我们更好地了解哪些方面？",
      avoid: "整个会谈都在介绍学校情况，没有给家人留出说话的时间。",
    },
    {
      title: "了解孩子以前得到过的支持",
      say: "每个孩子都有自己的学习方式。您的孩子以前在学校或校外得到过额外的帮助吗？比如在学习、说话、语言或专注力方面。有没有哪些做法很有帮助，我们可以继续使用？",
      avoid: "询问诊断或暗示某种诊断。请让家人用自己的话来描述。",
    },
    {
      title: "邀请家人分享曾经留意到的事情",
      say: "有时家人会在家里或以前的学校注意到孩子学习方面的一些情况。您有没有曾经想过、或希望我们多留意的地方？请只分享您觉得自在的内容。",
      avoid: "追问细节，或期望家人使用学校的专业术语。家人可能需要时间，或更愿意和熟悉的人交谈。",
    },
    {
      title: "共同商定一个下一步",
      say: "我们想尝试__，并在__一起回顾。您希望我们了解些什么？您希望一起讨论哪些问题？",
      avoid: "要求家人停止使用家庭语言。",
    },
    {
      title: "商定保持联系的方式",
      say: "您希望我们以什么方式、用哪种语言与您保持联系？下次见面时需要口译员吗？",
      avoid: "让孩子为家人做翻译。",
    },
  ],
  ko: [
    {
      title: "학생의 강점에서 시작하기",
      say: "학생이 __을/를 좋아하고 __할 때 잘한다는 것을 보았습니다. 가정에서는 어떤 강점과 관심사를 보시나요?",
      avoid: "어려움만 나열하며 대화를 시작하는 것.",
    },
    {
      title: "상황에 따른 언어 사용 알아보기",
      say: "학생은 사람에 따라 어떤 언어를 사용하나요? 그 언어로 무엇을 이야기하거나 읽거나 하는 것을 좋아하나요?",
      avoid: "영어 능력을 전반적인 능력의 척도로 보는 것.",
    },
    {
      title: "가정에서의 읽기와 이야기 알아보기",
      say: "학생이 다른 언어로 책을 읽거나, 글을 쓰거나, 이야기를 듣나요? 어떤 것이 쉽고, 어떤 것이 더 어렵게 느껴지나요?",
      avoid: "영어에서의 어려움이 모든 언어에서 똑같이 나타난다고 생각하는 것.",
    },
    {
      title: "가정에서 도움이 되는 것 알아보기",
      say: "가정에서 학생이 안정되고, 집중하거나, 차분해지는 데 무엇이 도움이 되나요? 학교에서도 시도해 볼 만한 것이 있을까요?",
      avoid: "학교에서 효과적인 방법이 가정에서도 똑같이 효과적일 거라고 생각하는 것, 또는 그 반대.",
    },
    {
      title: "구체적인 장면을 설명하고 의견 듣기",
      say: "__하는 동안 __을/를 관찰했습니다. __을/를 시도했고 이런 변화가 있었습니다. 가정에서도 비슷한 모습을 보시나요, 아니면 다른가요?",
      avoid: "한 번의 수업 관찰로 학생에게 꼬리표를 붙이거나 결론을 내리는 것.",
    },
    {
      title: "질문과 걱정을 나눌 시간 마련하기",
      say: "학교생활과 관련해 부모님이나 학생이 걱정하시는 점이 있나요? 저희가 더 잘 이해했으면 하는 부분은 무엇인가요?",
      avoid: "학교 소식만 전하느라 가족이 이야기할 시간을 남기지 않는 것.",
    },
    {
      title: "이전에 받은 지원 여쭤보기",
      say: "아이들은 저마다 배우는 방식이 다릅니다. 학생이 학교나 학교 밖에서 학습, 말하기, 언어, 집중 등과 관련해 따로 도움을 받은 적이 있나요? 도움이 되었던 방법이 있다면 저희도 이어가고 싶습니다.",
      avoid: "진단명을 묻거나 특정 진단을 암시하는 것. 가족이 자신의 말로 이야기하도록 해 주세요.",
    },
    {
      title: "궁금했던 점을 편하게 나누도록 초대하기",
      say: "가끔 가족들이 집이나 이전 학교에서 아이의 배움에 대해 눈여겨본 점이 있기도 합니다. 궁금하셨던 점이나 저희가 함께 지켜봐 주었으면 하는 부분이 있나요? 편하신 만큼만 말씀해 주셔도 괜찮습니다.",
      avoid: "자세한 내용을 재촉하거나 학교 전문 용어를 기대하는 것. 가족에게는 시간이 필요하거나, 잘 아는 사람과 이야기하는 것을 더 편하게 느낄 수 있습니다.",
    },
    {
      title: "작은 다음 단계를 함께 정하기",
      say: "__을/를 시도하고 __에 함께 돌아보고 싶습니다. 저희가 알아두면 좋을 점이 있나요? 함께 이야기하고 싶은 질문은 무엇인가요?",
      avoid: "가족에게 가정에서 쓰는 언어의 사용을 중단하도록 요청하는 것.",
    },
    {
      title: "연락 방법 정하기",
      say: "어떤 방법으로, 어떤 언어로 연락드리면 좋을까요? 다음에는 통역사가 있으면 도움이 될까요?",
      avoid: "학생에게 가족을 위해 통역을 하게 하는 것.",
    },
  ],
  ja: [
    {
      title: "お子さんの得意なことから話す",
      say: "お子さんは__が好きで、__のときに力を発揮していると感じました。ご家庭では、どんなことが得意で、何に興味を持っていますか？",
      avoid: "困っていることを並べるところから話を始めること。",
      reviewStatus: "draft",
    },
    {
      title: "場面ごとのことばの使い方を聞く",
      say: "お子さんは、相手によってどのようなことばを使いますか？ そのことばで、どんな話をしたり、何を読んだり、どんなことをしたりするのが好きですか？",
      avoid: "英語の力だけで、お子さんの力全体を判断すること。",
      reviewStatus: "draft",
    },
    {
      title: "家庭での読み書きやお話について聞く",
      say: "お子さんは、ほかのことばで読んだり書いたり、お話を聞いたりしますか？ お子さんにとって、どんなことがやりやすく、どんなことが難しいですか？",
      avoid: "英語で難しいことは、ほかのことばでも同じように難しいと決めつけること。",
      reviewStatus: "draft",
    },
    {
      title: "家庭で役立っている工夫を聞く",
      say: "ご家庭で、お子さんが気持ちを落ち着けたり、集中したりするのに役立つことはありますか？ 学校でも試せそうなことはありますか？",
      avoid: "学校でうまくいく方法は家庭でもうまくいく、またはその逆だと決めつけること。",
      reviewStatus: "draft",
    },
    {
      title: "具体的な場面を伝え、家庭での様子を聞く",
      say: "__のとき、__という様子が見られました。__を試したところ、こうした変化がありました。ご家庭でも似た様子が見られますか？ それとも違いますか？",
      avoid: "授業で一度見た様子だけで、お子さんにレッテルを貼ったり、結論を出したりすること。",
      reviewStatus: "draft",
    },
    {
      title: "質問や心配事を聞く時間を取る",
      say: "学校生活について、お子さんやご家族が心配していることはありますか？ 私たちにもっと知っておいてほしいことはありますか？",
      avoid: "学校からの話だけで面談を終え、ご家族が話す時間を取らないこと。",
      reviewStatus: "draft",
    },
    {
      title: "これまでに受けた支援について聞く",
      say: "学び方はお子さんによってさまざまです。これまで、学校や学校外で、学習、発話、ことば、集中などについて支援を受けたことはありますか？ 役に立ったことで、これからも続けられそうなことはありますか？",
      avoid: "診断を尋ねたり、特定の診断をほのめかしたりすること。ご家族自身のことばで話してもらいましょう。",
      reviewStatus: "draft",
    },
    {
      title: "これまでに気になったことを聞く",
      say: "ご家庭や以前の学校で、お子さんの学び方について気づいたことがあるかもしれません。気になっていたことや、学校でも様子を見てほしいことはありますか？ 話しやすいことだけで大丈夫です。",
      avoid: "詳しい話を無理に求めたり、学校の専門用語で説明してもらおうとしたりすること。ご家族には考える時間が必要な場合や、よく知っている相手のほうが話しやすい場合があります。",
      reviewStatus: "draft",
    },
    {
      title: "次に試す小さな一歩を一緒に決める",
      say: "__を試して、__に一緒に振り返りたいと思います。私たちに知っておいてほしいことはありますか？ 一緒に話し合いたいことはありますか？",
      avoid: "家庭で使っていることばを使わないようお願いすること。",
      reviewStatus: "draft",
    },
    {
      title: "今後の連絡方法を一緒に決める",
      say: "どのような方法で、どのことばで連絡を取り合うのがよいですか？ 次回の面談では通訳がいると話しやすいですか？",
      avoid: "お子さんにご家族の通訳を頼むこと。",
      reviewStatus: "draft",
    },
  ],
  de: [
    {
      title: "Mit den Stärken des Kindes beginnen",
      say: "Uns ist aufgefallen, dass Ihr Kind gerne __ und bei __ gut zurechtkommt. Welche Stärken und Interessen beobachten Sie zu Hause?",
      avoid: "Das Gespräch mit einer Liste von Schwierigkeiten beginnen.",
      reviewStatus: "draft",
    },
    {
      title: "Nach Sprachen in verschiedenen Situationen fragen",
      say: "Welche Sprachen verwendet Ihr Kind mit welchen Personen? Worüber spricht Ihr Kind in diesen Sprachen gern, und was liest oder macht es gern?",
      avoid: "Englischkenntnisse als Maßstab für die Fähigkeiten des Kindes nehmen.",
      reviewStatus: "draft",
    },
    {
      title: "Nach Lesen und Geschichten zu Hause fragen",
      say: "Liest oder schreibt Ihr Kind in einer anderen Sprache oder hört es Geschichten in einer anderen Sprache? Was fällt ihm dabei leicht, und was fällt ihm schwerer?",
      avoid: "Annehmen, dass Schwierigkeiten im Englischen in allen Sprachen gleichermaßen auftreten.",
      reviewStatus: "draft",
    },
    {
      title: "Fragen, was zu Hause hilft",
      say: "Was hilft Ihrem Kind zu Hause, zur Ruhe zu kommen, sich zu konzentrieren oder ruhig zu bleiben? Gibt es etwas, das wir auch in der Schule ausprobieren könnten?",
      avoid: "Davon ausgehen, dass dieselben Dinge in der Schule und zu Hause helfen.",
      reviewStatus: "draft",
    },
    {
      title: "Eine Situation beschreiben und nach der Sicht der Familie fragen",
      say: "Während __ ist uns __ aufgefallen. Wir haben __ ausprobiert und danach diese Veränderung bemerkt. Kommt Ihnen das bekannt vor oder erleben Sie es zu Hause anders?",
      avoid: "Aus einer einzelnen Beobachtung im Unterricht voreilige Schlüsse über das Kind ziehen oder es abstempeln.",
      reviewStatus: "draft",
    },
    {
      title: "Raum für Fragen und Sorgen lassen",
      say: "Gibt es etwas in der Schule, das Ihnen oder Ihrem Kind Sorgen macht? Was sollten wir besser verstehen?",
      avoid: "Nur über die Schule berichten und der Familie keine Zeit zum Erzählen lassen.",
      reviewStatus: "draft",
    },
    {
      title: "Nach früherer Unterstützung fragen",
      say: "Jedes Kind lernt auf seine Weise. Hat Ihr Kind schon einmal Unterstützung bekommen, etwa beim Lernen, Sprechen, beim Sprachgebrauch oder bei der Konzentration? Das kann in der Schule oder außerhalb gewesen sein. Gab es etwas, das geholfen hat und das wir weiterführen könnten?",
      avoid: "Nach einer Diagnose fragen oder eine vermuten. Lassen Sie die Familie in eigenen Worten erzählen.",
      reviewStatus: "draft",
    },
    {
      title: "Nach früheren Beobachtungen fragen",
      say: "Manchmal fällt Familien zu Hause oder an einer früheren Schule etwas darüber auf, wie ihr Kind lernt. Ist Ihnen etwas aufgefallen, oder gibt es etwas, worauf wir achten sollten? Erzählen Sie nur so viel, wie Sie möchten.",
      avoid: "Auf Einzelheiten drängen oder Fachsprache erwarten. Vielleicht braucht die Familie Zeit oder möchte lieber mit einer vertrauten Person sprechen.",
      reviewStatus: "draft",
    },
    {
      title: "Einen kleinen nächsten Schritt vereinbaren",
      say: "Wir würden gerne __ ausprobieren und am __ gemeinsam darauf zurückschauen. Was sollten wir wissen? Welche Fragen möchten Sie mit uns besprechen?",
      avoid: "Die Familie bitten, ihre Familiensprache nicht mehr zu verwenden.",
      reviewStatus: "draft",
    },
    {
      title: "Vereinbaren, wie wir in Kontakt bleiben",
      say: "Wie und in welcher Sprache möchten Sie mit uns in Kontakt bleiben? Wäre es für Sie hilfreich, wenn beim nächsten Gespräch jemand dolmetscht?",
      avoid: "Das Kind bitten, für seine Familie zu dolmetschen.",
      reviewStatus: "draft",
    },
  ],
} satisfies Record<string, FamilyStarter[]>;
