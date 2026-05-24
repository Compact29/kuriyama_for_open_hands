import { useLayoutEffect, useRef, useState } from "react";
import "./generated.css";

const teamMembers = {
  big: {
    name: "Соколов Дмитрий",
    role: "Должность",
    description: "Две строчки дополнительного описания подкрепляющего заголовок",
  },
  small3: {
    name: "Участник команды",
    role: "Должность",
    description: "Короткое описание роли и зоны ответственности в проекте",
  },
  small2: {
    name: "Участник команды",
    role: "Должность",
    description: "Короткое описание опыта и вклада в работу команды",
  },
  small1: {
    name: "Участник команды",
    role: "Должность",
    description: "Короткое описание специализации и задач участника",
  },
};

export default function GeneratedScene() {
  const rootRef = useRef(null);
  const [hoveredTeamMember, setHoveredTeamMember] = useState(null);
  const activeTeamMember = hoveredTeamMember ? teamMembers[hoveredTeamMember] : null;

  useLayoutEffect(() => {
    const rootElement = rootRef.current;
    if (!rootElement) {
      return;
    }

    const computedStyles = window.getComputedStyle(rootElement);
    const baseWidth = Number.parseFloat(computedStyles.getPropertyValue("--figma-base-width"));
    if (!Number.isFinite(baseWidth) || baseWidth <= 0) {
      return;
    }

    const updateScale = () => {
      const containerWidth = rootElement.parentElement?.clientWidth || window.innerWidth;
      if (!Number.isFinite(containerWidth) || containerWidth <= 0) {
        return;
      }

      const nextScale = containerWidth / baseWidth;
      rootElement.style.setProperty("--figma-scale", `${nextScale}px`);
    };

    updateScale();

    const resizeObserver = typeof ResizeObserver === "function"
      ? new ResizeObserver(updateScale)
      : null;
    if (resizeObserver && rootElement.parentElement) {
      resizeObserver.observe(rootElement.parentElement);
    }
    window.addEventListener("resize", updateScale);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateScale);
    };
  }, []);

  return (
    <main className="figma-page">
      <div ref={rootRef} className="figma-root figma-node scene-root-888-808" title={"Desktop - 48 (888:808)"}>
        <div className="figma-node node-desktop_-_48-vector_197-888-809" title={"Vector 197 (888:809)"} />
        <div className="figma-node node-desktop_-_48-ellipse_34-888-810" title={"Ellipse 34 (888:810)"} />
        <div className="figma-node node-desktop_-_48-ellipse_33-888-811" title={"Ellipse 33 (888:811)"} />
        <div className="figma-node node-desktop_-_48-arrow_22-888-812" title={"Arrow 22 (888:812)"} />
        <div className="figma-node node-desktop_-_48-ellipse-888-813" title={"ellipse (888:813)"} />
        <div className="figma-node node-desktop_-_48-vector_182-888-814" title={"Vector 182 (888:814)"} />
        <div className="figma-node node-desktop_-_48-ea1a39a9-cde5-48ed-a743-3bb7ee18c1ae_1-888-815" title={"ea1a39a9-cde5-48ed-a743-3bb7ee18c1ae 1 (888:815)"} />
        <div className="figma-node node-desktop_-_48-vector_84-888-816" title={"Vector 84 (888:816)"} />
        <div className="figma-node node-desktop_-_48-union-888-817" title={"Union (888:817)"}>
          <div className="figma-node node-desktop_-_48-union-ellipse_25-888-818" title={"Ellipse 25 (888:818)"} />
          <div className="figma-node node-desktop_-_48-union-ellipse_26-888-819" title={"Ellipse 26 (888:819)"} />
        </div>
        <div className="figma-node node-desktop_-_48-union-888-820" title={"Union (888:820)"}>
          <div className="figma-node node-desktop_-_48-union-ellipse_25-888-821" title={"Ellipse 25 (888:821)"} />
          <div className="figma-node node-desktop_-_48-union-ellipse_26-888-822" title={"Ellipse 26 (888:822)"} />
        </div>
        <div className="figma-node node-desktop_-_48-union-888-823" title={"Union (888:823)"}>
          <div className="figma-node node-desktop_-_48-union-ellipse_25-888-824" title={"Ellipse 25 (888:824)"} />
          <div className="figma-node node-desktop_-_48-union-ellipse_26-888-825" title={"Ellipse 26 (888:825)"} />
        </div>
        <div className="figma-node node-desktop_-_48-footer-888-826" title={"footer (888:826)"}>
          <div className="figma-node node-desktop_-_48-footer-back_shape-888-827" title={"back_shape (888:827)"} />
          <p className="figma-node node-desktop_-_48-footer--_-_-_-888-828" title={"Агротуризм Пчеловодство Ресурсы Цены (888:828)"}>{"Агротуризм\n\nПчеловодство\n\nРесурсы\n\nЦены"}</p>
          <p className="figma-node node-desktop_-_48-footer--_-_-_-_-_-888-829" title={"Информация, которую необходимо расположить в футере. (888:829)"}>{"Информация, которую необходимо расположить в футере."}</p>
        </div>
        <div className="figma-node node-desktop_-_48-slide_6-888-830" title={"slide 6 (888:830)"}>
          <div className="figma-node node-desktop_-_48-slide_6-bg_shape-888-831" title={"bg shape (888:831)"} />
          <div className="figma-node node-desktop_-_48-slide_6-img-888-832" title={"img (888:832)"} />
          <p className="figma-node node-desktop_-_48-slide_6--_-888-833" title={"хотите присоединиться? (888:833)"}>{"хотите\nприсоединиться?"}</p>
          <div className="figma-node node-desktop_-_48-slide_6-lead_button-888-834" title={"lead button (888:834)"}>
            <div className="figma-node node-slide_6-lead_button-ellipse_31-i888-834-182-140" title={"Ellipse 31 (I888:834;182:140)"} />
            <div className="figma-node node-slide_6-lead_button-ellipse_32-i888-834-182-141" title={"Ellipse 32 (I888:834;182:141)"} />
            <div className="figma-node node-slide_6-lead_button-subtract-i888-834-182-142" title={"Subtract (I888:834;182:142)"}>
              <div className="figma-node node-lead_button-subtract-ellipse_23-i888-834-182-143" title={"Ellipse 23 (I888:834;182:143)"} />
              <div className="figma-node node-lead_button-subtract-ellipse_24-i888-834-182-144" title={"Ellipse 24 (I888:834;182:144)"} />
            </div>
            <p className="figma-node node-slide_6-lead_button--_-i888-834-182-145" title={"Выбрать тариф (I888:834;182:145)"}>{"Выбрать тариф"}</p>
          </div>
          <p className="figma-node node-desktop_-_48-slide_6--_-_-_-_-888-835" title={"Приглашение посетить страницу с вакансиями (888:835)"}>{"Приглашение посетить страницу с вакансиями"}</p>
        </div>
        <div className="figma-node node-desktop_-_48-slide_7-888-836" title={"slide 7 (888:836)"}>
          <div className="figma-node node-desktop_-_48-slide_7-back-888-837" title={"back (888:837)"}>
            <div className="figma-node node-slide_7-back-vector-mask-888-838-mask" title={"Mask wrapper for Vector"}>
              <div className="figma-node node-slide_7-back-rectangle_141-888-839" title={"Rectangle 141 (888:839)"} />
            </div>
          </div>
          <p className="figma-node node-desktop_-_48-slide_7--_-_-_-888-840" title={"природа. тишина. покой. Курияма. (888:840)"}>{"природа. тишина. покой. Курияма."}</p>
          <p className="figma-node node-desktop_-_48-slide_7--79999999999-888-841" title={"+79999999999 (888:841)"}>{"+79999999999"}</p>
          <p className="figma-node node-desktop_-_48-slide_7-email-mail-ru-888-842" title={"email@mail.ru (888:842)"}>{"email@mail.ru"}</p>
          <p className="figma-node node-desktop_-_48-slide_7--tg12345-888-843" title={"@tg12345 (888:843)"}>{"@tg12345"}</p>
          <p className="figma-node node-desktop_-_48-slide_7--_---_-_12-888-844" title={"ул. Такая-то, д. 12 (888:844)"}>{"ул. Такая-то, д. 12"}</p>
          <div className="figma-node node-desktop_-_48-slide_7-form-888-845" title={"form (888:845)"}>
            <div className="figma-node node-slide_7-form-rectangle_174-888-846" title={"Rectangle 174 (888:846)"} />
            <p className="figma-node node-slide_7-form-888-847" title={"Имя (888:847)"}>{"Имя"}</p>
            <p className="figma-node node-slide_7-form-888-848" title={"Телефон (888:848)"}>{"Телефон"}</p>
            <p className="figma-node node-slide_7-form--_-_-888-849" title={"обсудим ваш случай (888:849)"}>{"обсудим ваш случай"}</p>
            <div className="figma-node node-slide_7-form-vector_70-888-850" title={"Vector 70 (888:850)"} />
            <div className="figma-node node-slide_7-form-vector_71-888-851" title={"Vector 71 (888:851)"} />
            <div className="figma-node node-slide_7-form-frame_58-888-852" title={"Frame 58 (888:852)"}>
              <p className="figma-node node-form-frame_58-888-853" title={"Связаться (888:853)"}>{"Связаться"}</p>
            </div>
          </div>
          <div className="figma-node node-desktop_-_48-slide_7-vector_82-888-854" title={"Vector 82 (888:854)"} />
          <div className="figma-node node-desktop_-_48-slide_7-group_45-888-855" title={"Group 45 (888:855)"}>
            <div className="figma-node node-slide_7-group_45-ellipse_25-888-856" title={"Ellipse 25 (888:856)"} />
            <div className="figma-node node-slide_7-group_45-ellipse_26-888-857" title={"Ellipse 26 (888:857)"} />
          </div>
          <div className="figma-node node-desktop_-_48-slide_7-vector_81-888-858" title={"Vector 81 (888:858)"} />
        </div>
        <div className="figma-node node-desktop_-_48-slide_5-888-859" title={"slide 5 (888:859)"}>
          <div className="figma-node node-desktop_-_48-slide_5-bg_none-888-860" title={"bg none (888:860)"} />
          <p className="figma-node node-desktop_-_48-slide_5-888-861" title={"команда (888:861)"}>{"команда"}</p>
          <div className="figma-node node-desktop_-_48-slide_5-big-888-862 team-photo team-photo-big" title={"big (888:862)"} tabIndex={0} role="button" aria-label="Показать описание Соколов Дмитрий" onMouseEnter={() => setHoveredTeamMember("big")} onMouseLeave={() => setHoveredTeamMember(null)} onFocus={() => setHoveredTeamMember("big")} onBlur={() => setHoveredTeamMember(null)} />
          <div className="figma-node node-desktop_-_48-slide_5-small_3-888-863 team-photo team-photo-small-3" title={"small 3 (888:863)"} tabIndex={0} role="button" aria-label="Показать описание участника команды" onMouseEnter={() => setHoveredTeamMember("small3")} onMouseLeave={() => setHoveredTeamMember(null)} onFocus={() => setHoveredTeamMember("small3")} onBlur={() => setHoveredTeamMember(null)} />
          <div className="figma-node node-desktop_-_48-slide_5-small_2-888-864 team-photo team-photo-small-2" title={"small 2 (888:864)"} tabIndex={0} role="button" aria-label="Показать описание участника команды" onMouseEnter={() => setHoveredTeamMember("small2")} onMouseLeave={() => setHoveredTeamMember(null)} onFocus={() => setHoveredTeamMember("small2")} onBlur={() => setHoveredTeamMember(null)} />
          <div className="figma-node node-desktop_-_48-slide_5-small_1-888-865 team-photo team-photo-small-1" title={"small 1 (888:865)"} tabIndex={0} role="button" aria-label="Показать описание участника команды" onMouseEnter={() => setHoveredTeamMember("small1")} onMouseLeave={() => setHoveredTeamMember(null)} onFocus={() => setHoveredTeamMember("small1")} onBlur={() => setHoveredTeamMember(null)} />
          {activeTeamMember ? (
            <div className="figma-node team-member-details" aria-live="polite">
              <p className="figma-node node-desktop_-_48-slide_5--_-_-_-_-_-888-866" title={`${activeTeamMember.description} (888:866)`}>{activeTeamMember.description}</p>
              <p className="figma-node node-desktop_-_48-slide_5-888-867" title={`${activeTeamMember.role} (888:867)`}>{activeTeamMember.role}</p>
              <p className="figma-node node-desktop_-_48-slide_5--_-888-868" title={`${activeTeamMember.name} (888:868)`}>{activeTeamMember.name}</p>
            </div>
          ) : null}
        </div>
        <div className="figma-node node-desktop_-_48-slide_4-888-869" title={"slide 4 (888:869)"}>
          <div className="figma-node node-desktop_-_48-slide_4-bg_none-888-870" title={"bg none (888:870)"} />
          <p className="figma-node node-desktop_-_48-slide_4--_-888-871" title={"наш подход (888:871)"}>{"наш подход"}</p>
          <p className="figma-node node-desktop_-_48-slide_4--_-_-_-_-_-888-872" title={"Две строчки дополнительного описания подкрепляющего заголовок (888:872)"}>{"Две строчки дополнительного описания подкрепляющего заголовок"}</p>
          <p className="figma-node node-desktop_-_48-slide_4--_-_-_-_-_-888-873" title={"Две строчки дополнительного описания подкрепляющего заголовок (888:873)"}>{"Две строчки дополнительного описания подкрепляющего заголовок"}</p>
          <p className="figma-node node-desktop_-_48-slide_4--_-_-_-_-_-888-874" title={"Две строчки дополнительного описания подкрепляющего заголовок (888:874)"}>{"Две строчки дополнительного описания подкрепляющего заголовок"}</p>
          <p className="figma-node node-desktop_-_48-slide_4--_-_-_-_-_-888-875" title={"Две строчки дополнительного описания подкрепляющего заголовок (888:875)"}>{"Две строчки дополнительного описания подкрепляющего заголовок"}</p>
          <p className="figma-node node-desktop_-_48-slide_4-888-876" title={"Заголовок (888:876)"}>{"Заголовок"}</p>
          <p className="figma-node node-desktop_-_48-slide_4-888-877" title={"Заголовок (888:877)"}>{"Заголовок"}</p>
          <p className="figma-node node-desktop_-_48-slide_4-888-878" title={"Заголовок (888:878)"}>{"Заголовок"}</p>
          <p className="figma-node node-desktop_-_48-slide_4-888-879" title={"Заголовок (888:879)"}>{"Заголовок"}</p>
          <div className="figma-node node-desktop_-_48-slide_4-rectangle_200-888-880" title={"Rectangle 200 (888:880)"} />
          <div className="figma-node node-desktop_-_48-slide_4-rectangle_223-888-881" title={"Rectangle 223 (888:881)"} />
          <div className="figma-node node-desktop_-_48-slide_4-image_115-888-882" title={"image 115 (888:882)"} />
          <div className="figma-node node-desktop_-_48-slide_4-insect-background-closeup-pollination-beauty_1-888-883" title={"insect-background-closeup-pollination-beauty 1 (888:883)"} />
        </div>
        <div className="figma-node node-desktop_-_48-slide_3-888-884" title={"slide 3 (888:884)"}>
          <div className="figma-node node-desktop_-_48-slide_3-bg_none-888-885" title={"bg none (888:885)"} />
          <p className="figma-node node-desktop_-_48-slide_3-888-886" title={"история (888:886)"}>{"история"}</p>
          <div className="figma-node node-desktop_-_48-slide_3-img_3-888-887" title={"img 3 (888:887)"} />
          <div className="figma-node node-desktop_-_48-slide_3-img_2-888-888" title={"img 2 (888:888)"} />
          <div className="figma-node node-desktop_-_48-slide_3-img_1-888-889" title={"img 1 (888:889)"} />
          <p className="figma-node node-desktop_-_48-slide_3-2_0_2_5-888-890" title={"2 0 2 5 (888:890)"}>{"2\n0\n2\n5"}</p>
          <p className="figma-node node-desktop_-_48-slide_3-2_0_2_3-888-891" title={"2 0 2 3 (888:891)"}>{"2\n0\n2\n3"}</p>
          <p className="figma-node node-desktop_-_48-slide_3-2_0_2_1-888-892" title={"2 0 2 1 (888:892)"}>{"2\n0\n2\n1"}</p>
          <p className="figma-node node-desktop_-_48-slide_3-888-893" title={"Заголовок (888:893)"}>{"Заголовок"}</p>
          <p className="figma-node node-desktop_-_48-slide_3--_-_-_-_-_-_-_-_-_---_-888-894" title={"Описание, подробнее раскрывающее заголовок. Описание вехи истории пасеки в две-три строчки (888:894)"}>{"Описание, подробнее раскрывающее заголовок. Описание вехи истории пасеки \nв две-три строчки"}</p>
          <p className="figma-node node-desktop_-_48-slide_3-888-895" title={"Заголовок (888:895)"}>{"Заголовок"}</p>
          <p className="figma-node node-desktop_-_48-slide_3--_-_-_-_-_-_-_-_-_---_-888-896" title={"Описание, подробнее раскрывающее заголовок. Описание вехи истории пасеки в две-три строчки (888:896)"}>{"Описание, подробнее раскрывающее заголовок. Описание вехи истории пасеки \nв две-три строчки"}</p>
          <p className="figma-node node-desktop_-_48-slide_3-888-897" title={"Заголовок (888:897)"}>{"Заголовок"}</p>
          <p className="figma-node node-desktop_-_48-slide_3--_-_-_-_-_-_-_-_-_---_-888-898" title={"Описание, подробнее раскрывающее заголовок. Описание вехи истории пасеки в две-три строчки (888:898)"}>{"Описание, подробнее раскрывающее заголовок. Описание вехи истории пасеки в две-три строчки"}</p>
        </div>
        <div className="figma-node node-desktop_-_48-slide_2-888-899" title={"slide 2 (888:899)"}>
          <div className="figma-node node-desktop_-_48-slide_2-bg_none-888-900" title={"bg none (888:900)"} />
          <p className="figma-node node-desktop_-_48-slide_2-888-901" title={"идея (888:901)"}>{"идея"}</p>
          <p className="figma-node node-desktop_-_48-slide_2--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-888-902" title={"Несколько строчек о главной идее позади Куриямы. Можно добавить перевод названия и смысл стоящий за ним (888:902)"}>{"Несколько строчек о главной идее позади Куриямы. Можно добавить перевод названия \nи смысл стоящий за ним"}</p>
          <p className="figma-node node-desktop_-_48-slide_2--_-_-_-_-_-_-_-_-_-_-_-888-903" title={"О идее и философии названия, если имеется. Можно заменить на другую информацию (888:903)"}>{"О идее и философии названия, если имеется. Можно заменить на другую информацию"}</p>
          <p className="figma-node node-desktop_-_48-slide_2--_-_-_-_-_-888-904" title={"Курияма (яп. 栗山) - каштановая гора (888:904)"}>{"Курияма (яп. 栗山) - каштановая гора"}</p>
          <div className="figma-node node-desktop_-_48-slide_2-img_center-888-905" title={"img center (888:905)"} />
        </div>
        <div className="figma-node node-desktop_-_48-slide_1-888-906" title={"slide 1 (888:906)"}>
          <div className="figma-node node-desktop_-_48-slide_1--_-_-_1-888-907" title={"гл экран фон 1 (888:907)"} />
          <div className="figma-node node-desktop_-_48-slide_1-frame_77-888-908" title={"Frame 77 (888:908)"}>
            <div className="figma-node node-slide_1-frame_77-group_40-i888-908-404-324" title={"Group 40 (I888:908;404:324)"}>
              <p className="figma-node node-frame_77-group_40-i888-908-404-325" title={"к (I888:908;404:325)"}>{"к"}</p>
              <p className="figma-node node-frame_77-group_40-i888-908-404-326" title={"Агротуризм (I888:908;404:326)"}>{"Агротуризм"}</p>
              <p className="figma-node node-frame_77-group_40-i888-908-404-327" title={"Пчеловодство (I888:908;404:327)"}>{"Пчеловодство"}</p>
              <p className="figma-node node-frame_77-group_40-i888-908-404-328" title={"Продукция (I888:908;404:328)"}>{"Продукция"}</p>
              <p className="figma-node node-frame_77-group_40-i888-908-404-329" title={"История (I888:908;404:329)"}>{"История"}</p>
              <p className="figma-node node-frame_77-group_40-i888-908-404-330" title={"Ресурсы (I888:908;404:330)"}>{"Ресурсы"}</p>
              <p className="figma-node node-frame_77-group_40-i888-908-404-331" title={"Цены (I888:908;404:331)"}>{"Цены"}</p>
              <div className="figma-node node-frame_77-group_40-frame_67-i888-908-404-332" title={"Frame 67 (I888:908;404:332)"}>
                <p className="figma-node node-group_40-frame_67-i888-908-404-332-191-38" title={"Связаться (I888:908;404:332;191:38)"}>{"Связаться"}</p>
              </div>
            </div>
          </div>
          <p className="figma-node node-desktop_-_48-slide_1--_-_-_-888-909" title={"Главная/ Концепция и команда (888:909)"}>{"Главная/ Концепция и команда"}</p>
          <p className="figma-node node-desktop_-_48-slide_1--_-_-888-910" title={"концепция и команда (888:910)"}>{"концепция \nи команда"}</p>
          <p className="figma-node node-desktop_-_48-slide_1--_-_-_-_-_-888-911" title={"Две строчки дополнительного описания подкрепляющего заголовок (888:911)"}>{"Две строчки дополнительного описания подкрепляющего заголовок"}</p>
          <div className="figma-node node-desktop_-_48-slide_1-ellipse-888-912" title={"ellipse (888:912)"} />
          <div className="figma-node node-desktop_-_48-slide_1-imgs-888-913" title={"imgs (888:913)"}>
            <div className="figma-node node-slide_1-imgs-rectangle_302-888-914" title={"Rectangle 302 (888:914)"} />
            <div className="figma-node node-slide_1-imgs-rectangle_303-888-915" title={"Rectangle 303 (888:915)"} />
          </div>
        </div>
        <div className="figma-node node-desktop_-_48-vector_181-888-916" title={"Vector 181 (888:916)"} />
        <div className="figma-node node-desktop_-_48-left_image-888-917" title={"left_image (888:917)"} />
        <div className="figma-node node-desktop_-_48-vector_85-888-918" title={"Vector 85 (888:918)"} />
      </div>
    </main>
  );
}
