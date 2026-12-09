/* @ds-generated 00c42924be5b1d8a — `pnpm ds:gen` 이 만든 파일입니다.
   컴포넌트 카탈로그 · 분류 커버리지
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { C, MONO, Shell, H3, Pill, Table, Td, Note, SourceBadge, useL } from "./chrome";

type Row = {
  name: string; pascal: string; nodeId: string; page: string;
  description: string; descriptionLang: string; descriptionSource: string;
  variantCount: number;
  props: { name: string; kind: string; options: string[] }[];
  states: string[]; storyCount: number; hasCodeConnect: boolean;
};

const ROWS = [{"name":"Accordion","pascal":"Accordion","nodeId":"","page":"","description":"A stack of titled sections that open and close.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus","expanded"],"storyCount":5,"hasCodeConnect":false},{"name":"Badge","pascal":"Badge","nodeId":"0:5200","page":"컴포넌트 정리","description":"","descriptionLang":"en","descriptionSource":"none","variantCount":5,"props":[],"states":[],"storyCount":6,"hasCodeConnect":true},{"name":"Breadcrumb","pascal":"Breadcrumb","nodeId":"","page":"","description":"A trail of links showing where the current page sits in the site.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus"],"storyCount":4,"hasCodeConnect":false},{"name":"Button","pascal":"Button","nodeId":"0:4856","page":"컴포넌트 정리","description":"A button that runs the main action. Use only one Primary button per screen.","descriptionLang":"en","descriptionSource":"figma","variantCount":48,"props":[],"states":["hover","pressed","disabled"],"storyCount":7,"hasCodeConnect":true},{"name":"ButtonIcon","pascal":"ButtonIcon","nodeId":"","page":"","description":"","descriptionLang":"en","descriptionSource":"none","variantCount":0,"props":[],"states":[],"storyCount":7,"hasCodeConnect":false},{"name":"Callouts","pascal":"Callouts","nodeId":"","page":"","description":"","descriptionLang":"en","descriptionSource":"none","variantCount":0,"props":[],"states":[],"storyCount":6,"hasCodeConnect":false},{"name":"Card","pascal":"Card","nodeId":"0:5400","page":"컴포넌트 정리","description":"A surface that groups related content.","descriptionLang":"en","descriptionSource":"figma","variantCount":0,"props":[],"states":[],"storyCount":8,"hasCodeConnect":true},{"name":"Checkbox","pascal":"Checkbox","nodeId":"","page":"","description":"A checkbox for turning one option on or off.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus"],"storyCount":3,"hasCodeConnect":false},{"name":"Chips","pascal":"Chips","nodeId":"","page":"","description":"","descriptionLang":"en","descriptionSource":"none","variantCount":0,"props":[],"states":[],"storyCount":5,"hasCodeConnect":false},{"name":"CodeSnippet","pascal":"CodeSnippet","nodeId":"","page":"","description":"A piece of code to show and copy.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus","expanded"],"storyCount":6,"hasCodeConnect":false},{"name":"ComboBox","pascal":"ComboBox","nodeId":"","page":"","description":"Combo box — a choice you narrow down by typing.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus","invalid","readOnly"],"storyCount":6,"hasCodeConnect":false},{"name":"ContainedList","pascal":"ContainedList","nodeId":"","page":"","description":"A list with a title.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus"],"storyCount":3,"hasCodeConnect":false},{"name":"ContentSwitcher","pascal":"ContentSwitcher","nodeId":"","page":"","description":"A row of options that switches the content shown in one place.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus","selected"],"storyCount":4,"hasCodeConnect":false},{"name":"DatePicker","pascal":"DatePicker","nodeId":"","page":"","description":"A date input with a pop-up calendar.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus","invalid","readOnly"],"storyCount":5,"hasCodeConnect":false},{"name":"Dropdown","pascal":"Dropdown","nodeId":"","page":"","description":"A custom-built dropdown for picking one option.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus","invalid","readOnly"],"storyCount":5,"hasCodeConnect":false},{"name":"FileUploader","pascal":"FileUploader","nodeId":"","page":"","description":"A control for choosing and uploading files.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus","invalid","readOnly"],"storyCount":5,"hasCodeConnect":false},{"name":"Icon","pascal":"Icon","nodeId":"","page":"","description":"A single-color SVG icon. Clicks and navigation belong to the parent Button/IconButton/Link.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":[],"storyCount":10,"hasCodeConnect":false},{"name":"IconButton","pascal":"IconButton","nodeId":"","page":"","description":"A button that shows only an icon. It is square, and `label` is its accessible name.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","active","focus"],"storyCount":5,"hasCodeConnect":false},{"name":"InlineLoading","pascal":"InlineLoading","nodeId":"","page":"","description":"A small progress indicator that sits next to a button or form. It shows the status with both an icon shape (spinner, check mark, exclamation mark) and text — never by color alone.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":[],"storyCount":5,"hasCodeConnect":false},{"name":"Link","pascal":"Link","nodeId":"","page":"","description":"A text link. Use it only to go to another page — to run an action, use Button.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","active","focus","visited"],"storyCount":5,"hasCodeConnect":false},{"name":"Loading","pascal":"Loading","nodeId":"","page":"","description":"A loading indicator (spinner).","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":[],"storyCount":5,"hasCodeConnect":false},{"name":"Modal","pascal":"Modal","nodeId":"","page":"","description":"A dialog that opens on top of the page.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["open"],"storyCount":3,"hasCodeConnect":false},{"name":"MultiSelect","pascal":"MultiSelect","nodeId":"","page":"","description":"A dropdown for choosing several options.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus","invalid","readOnly"],"storyCount":5,"hasCodeConnect":false},{"name":"NavBar","pascal":"NavBar","nodeId":"","page":"","description":"","descriptionLang":"en","descriptionSource":"none","variantCount":0,"props":[],"states":[],"storyCount":3,"hasCodeConnect":false},{"name":"Notification","pascal":"Notification","nodeId":"","page":"","description":"A notification message.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":[],"storyCount":6,"hasCodeConnect":false},{"name":"NumberInput","pascal":"NumberInput","nodeId":"","page":"","description":"A field for entering a number.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus","invalid","readOnly"],"storyCount":6,"hasCodeConnect":false},{"name":"OverflowMenu","pascal":"OverflowMenu","nodeId":"","page":"","description":"A \"more actions\" menu behind a three-dot button.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","active","focus"],"storyCount":5,"hasCodeConnect":false},{"name":"Pagination","pascal":"Pagination","nodeId":"","page":"","description":"Controls for moving between pages.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus"],"storyCount":3,"hasCodeConnect":false},{"name":"Popover","pascal":"Popover","nodeId":"","page":"","description":"A small pop-up panel that opens next to a button.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["open"],"storyCount":7,"hasCodeConnect":false},{"name":"ProgressBar","pascal":"ProgressBar","nodeId":"","page":"","description":"A bar that shows how far a task has progressed.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":[],"storyCount":4,"hasCodeConnect":false},{"name":"ProgressIndicator","pascal":"ProgressIndicator","nodeId":"","page":"","description":"A step-by-step progress tracker.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["complete","current","incomplete","error"],"storyCount":3,"hasCodeConnect":false},{"name":"RadioButton","pascal":"RadioButton","nodeId":"","page":"","description":"A radio button for choosing one option from a set.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus"],"storyCount":3,"hasCodeConnect":false},{"name":"Search","pascal":"Search","nodeId":"","page":"","description":"Search field.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus","invalid","readOnly"],"storyCount":5,"hasCodeConnect":false},{"name":"Select","pascal":"Select","nodeId":"","page":"","description":"Native select box. On mobile the phone's own picker opens, and the browser handles keyboard and screen-reader support. Use Dropdown only when the options need custom formatting. The ref points to the `<select>`.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus","invalid","readOnly"],"storyCount":5,"hasCodeConnect":false},{"name":"ServiceIcon","pascal":"ServiceIcon","nodeId":"","page":"","description":"","descriptionLang":"en","descriptionSource":"none","variantCount":0,"props":[],"states":[],"storyCount":5,"hasCodeConnect":false},{"name":"ServiceTab","pascal":"ServiceTab","nodeId":"","page":"","description":"","descriptionLang":"en","descriptionSource":"none","variantCount":0,"props":[],"states":[],"storyCount":5,"hasCodeConnect":false},{"name":"Skeleton","pascal":"Skeleton","nodeId":"","page":"","description":"Loading placeholder.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":[],"storyCount":5,"hasCodeConnect":false},{"name":"Slider","pascal":"Slider","nodeId":"","page":"","description":"A slider for picking a number by dragging a handle along a track.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus"],"storyCount":4,"hasCodeConnect":false},{"name":"StructuredList","pascal":"StructuredList","nodeId":"","page":"","description":"A list laid out in rows and columns, like a simple table.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus","selected"],"storyCount":3,"hasCodeConnect":false},{"name":"Tabs","pascal":"Tabs","nodeId":"","page":"","description":"A row of tabs that switches between panels of content.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus","selected"],"storyCount":3,"hasCodeConnect":false},{"name":"Tag","pascal":"Tag","nodeId":"","page":"","description":"Category or filter label. If it can be removed (dismissible), a × button follows the text. Only the ×, not the whole tag, is a button, so pressing the tag and removing it never get mixed up.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus"],"storyCount":7,"hasCodeConnect":false},{"name":"Text","pascal":"Text","nodeId":"","page":"","description":"Single source for static text and native headings. Starter spec Text revision 2.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":[],"storyCount":5,"hasCodeConnect":false},{"name":"TextInput","pascal":"TextInput","nodeId":"","page":"","description":"Single-line text input.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus","invalid","readOnly"],"storyCount":5,"hasCodeConnect":false},{"name":"Textarea","pascal":"Textarea","nodeId":"","page":"","description":"Multi-line text input. The ref points to the `<textarea>`. `children` goes below the helper text, not inside the textarea (set the textarea's value with value/defaultValue).","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus","invalid","readOnly"],"storyCount":5,"hasCodeConnect":false},{"name":"Tile","pascal":"Tile","nodeId":"","page":"","description":"Tile — a surface that holds content. Each variant behaves differently.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","active","focus"],"storyCount":7,"hasCodeConnect":false},{"name":"TimePicker","pascal":"TimePicker","nodeId":"","page":"","description":"A field for entering a time.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus","invalid","readOnly"],"storyCount":6,"hasCodeConnect":false},{"name":"Toggle","pascal":"Toggle","nodeId":"","page":"","description":"On/off switch.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus"],"storyCount":4,"hasCodeConnect":false},{"name":"Toggletip","pascal":"Toggletip","nodeId":"","page":"","description":"A small help bubble that opens when you click an info button.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["open"],"storyCount":5,"hasCodeConnect":false},{"name":"Tooltip","pascal":"Tooltip","nodeId":"","page":"","description":"A short hint that appears when you hover over or focus an element.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["visible"],"storyCount":5,"hasCodeConnect":false},{"name":"TreeView","pascal":"TreeView","nodeId":"","page":"","description":"A list of items nested in folders that open and close.","descriptionLang":"en","descriptionSource":"code","variantCount":0,"props":[],"states":["hover","focus","selected","expanded"],"storyCount":5,"hasCodeConnect":false}] as Row[];
const LEVEL = "L2a";
const TOKEN_COUNT = 122;
const COVERAGE = {"rows":[{"category":"Typography","total":10,"haveCount":2,"have":[{"item":"Link","name":"Link","exact":true},{"item":"Text","name":"Text","exact":true}],"missing":["Blockquote","Caption","Code","Heading","Kbd","Label","List","Paragraph"]},{"category":"Container","total":11,"haveCount":1,"have":[{"item":"Accordion","name":"Accordion","exact":true}],"missing":["AspectRatio","Box","Collapse","Collapsible","Divider","OptionsTile","Panel","ScrollArea","Separator","Space"]},{"category":"Card","total":5,"haveCount":2,"have":[{"item":"Card","name":"Card","exact":true},{"item":"Tile","name":"Tile","exact":true}],"missing":["BentoCard","Item","MediaCard"]},{"category":"Media","total":9,"haveCount":1,"have":[{"item":"Icon","name":"ServiceIcon","exact":false}],"missing":["Avatar","Carousel","Gallery","Image","Lightbox","QRCode","Thumbnail","Video"]},{"category":"Data Display","total":24,"haveCount":11,"have":[{"item":"Badge","name":"Badge","exact":true},{"item":"Chip","name":"Chips","exact":false},{"item":"CodeSnippet","name":"CodeSnippet","exact":true},{"item":"ContainedList","name":"ContainedList","exact":true},{"item":"InlineLoading","name":"InlineLoading","exact":true},{"item":"Loading","name":"Loading","exact":true},{"item":"Progress","name":"ProgressBar","exact":false},{"item":"Skeleton","name":"Skeleton","exact":true},{"item":"StructuredList","name":"StructuredList","exact":true},{"item":"Tag","name":"Tag","exact":true},{"item":"Tree","name":"TreeView","exact":false}],"missing":["AISkeleton","BigNumber","Calendar","Chart","DataTable","Empty","IconIndicator","Meter","ShapeIndicator","Spinner","Statistic","Table","Timeline"]},{"category":"In-page Navigation","total":10,"haveCount":5,"have":[{"item":"Breadcrumb","name":"Breadcrumb","exact":true},{"item":"ContentSwitcher","name":"ContentSwitcher","exact":true},{"item":"Pagination","name":"Pagination","exact":true},{"item":"ProgressIndicator","name":"ProgressIndicator","exact":true},{"item":"Tabs","name":"Tabs","exact":true}],"missing":["Anchor","SegmentedControl","Stepper","Steps","ToggleGroup"]},{"category":"Input & Control","total":33,"haveCount":14,"have":[{"item":"Button","name":"RadioButton","exact":false},{"item":"Checkbox","name":"Checkbox","exact":true},{"item":"Combobox","name":"ComboBox","exact":true},{"item":"DatePicker","name":"DatePicker","exact":true},{"item":"Dropdown","name":"Dropdown","exact":true},{"item":"FileUploader","name":"FileUploader","exact":true},{"item":"IconButton","name":"IconButton","exact":true},{"item":"Select","name":"Select","exact":true},{"item":"Input","name":"TextInput","exact":false},{"item":"Search","name":"Search","exact":true},{"item":"Slider","name":"Slider","exact":true},{"item":"Textarea","name":"Textarea","exact":true},{"item":"TimePicker","name":"TimePicker","exact":true},{"item":"Toggle","name":"Toggle","exact":true}],"missing":["Attachment","ButtonGroup","ColorPicker","DateRangePicker","EditInPlace","ExpandableSearch","Field","Form","InputGroup","InputOTP","MenuButton","NativeSelect","PasswordInput","Radio","RadioGroup","Rating","SplitButton","Switch","Upload"]},{"category":"Layout","total":10,"haveCount":0,"have":[],"missing":["BentoGrid","Container","Flex","Grid","Layout","Masonry","Resizable","SplitScreen","Splitter","Stack"]},{"category":"Overlay & Feedback","total":26,"haveCount":5,"have":[{"item":"Modal","name":"Modal","exact":true},{"item":"Notification","name":"Notification","exact":true},{"item":"Popover","name":"Popover","exact":true},{"item":"Toggletip","name":"Toggletip","exact":true},{"item":"Tooltip","name":"Tooltip","exact":true}],"missing":["Alert","AlertDialog","Banner","Coachmark","Command","ContextMenu","Dialog","Drawer","DropdownMenu","FullPageError","Guidebanner","HoverCard","InterstitialScreen","NotificationsPanel","Sheet","SidePanel","Snackbar","Sonner","Tearsheet","Toast","Tour"]},{"category":"Navigation (Global)","total":13,"haveCount":2,"have":[{"item":"Navbar","name":"NavBar","exact":true},{"item":"Menu","name":"OverflowMenu","exact":false}],"missing":["AppBar","BottomNavigation","CommandPalette","Dock","Footer","Header","Menubar","NavigationMenu","PageHeader","Sidebar","UIShell"]}],"unclassified":["Callouts","ServiceTab"],"totals":{"items":151,"have":43,"categoriesWithAny":9,"categories":10}} as {
  rows: { category: string; total: number; haveCount: number; have: { item: string; name: string; exact: boolean }[]; missing: string[] }[];
  unclassified: string[];
  totals: { items: number; have: number; categoriesWithAny: number; categories: number };
};

const meta = {
  title: "Overview/컴포넌트",
  parameters: { layout: "fullscreen", options: { showPanel: false } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const Stat = ({ label, value, sub }: { label: string; value: string | number; sub?: string }) => (
  <div style={{ border: "1px solid " + C.line, borderRadius: 8, padding: "12px 16px", minWidth: 128 }}>
    <div style={{ color: C.faint, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</div>
    <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2, fontVariantNumeric: "tabular-nums" }}>{value}</div>
    {sub ? <div style={{ color: C.dim, fontSize: 11 }}>{sub}</div> : null}
  </div>
);

function CatalogPage() {
  const L = useL();
  const cats = COVERAGE.totals.categoriesWithAny + "/" + COVERAGE.totals.categories;
  return (
    <Shell
      title={L("컴포넌트", "Components")}
      desc={L("실제 src/components 목록과 공개 API·CSF 스토리에서 생성한 목록입니다. 등록과 사람 검수는 별개입니다.", "Generated from actual src/components, public APIs and CSF stories. Listing is separate from human review.")}
    >
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 8 }}>
        <Stat label={L("컴포넌트", "Components")} value={ROWS.length} />
        <Stat label={L("variant 조합", "Variant combinations")} value={ROWS.reduce((n, r) => n + r.variantCount, 0)} />
        <Stat label={L("토큰", "Tokens")} value={TOKEN_COUNT} sub={LEVEL} />
        <Stat label="Code Connect" value={ROWS.filter((r) => r.hasCodeConnect).length + "/" + ROWS.length} sub={L("Figma↔코드 앵커", "Figma↔code anchor")} />
        <Stat label={L("설명", "Descriptions")} value={ROWS.filter((r) => r.description).length + "/" + ROWS.length} sub={L("Figma 또는 사람", "Figma or a person")} />
        <Stat label={L("분류 커버리지", "Taxonomy coverage")} value={COVERAGE.totals.have + "/" + COVERAGE.totals.items} sub={L(cats + " 카테고리", cats + " categories")} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12, marginTop: 20 }}>
        {ROWS.map((r) => (
          <div key={r.name} style={{ border: "1px solid " + C.line, borderRadius: 10, padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
              <div style={{ fontSize: 15, fontWeight: 700 }}>{r.name}</div>
              <span style={{ fontFamily: MONO, fontSize: 10, color: C.faint }}>{r.nodeId}</span>
            </div>

            {r.description
              ? <div lang={r.descriptionLang} style={{ color: C.dim, minHeight: 34 }}>{r.description}</div>
              : <div style={{ color: C.faint, minHeight: 34, fontStyle: "italic" }}>{L(<>설명 없음 — Figma 의 컴포넌트 description 을 채우거나 <code>ds:enrich</code> 를 켜세요.</>, <>No description — fill in the component description in Figma or enable <code>ds:enrich</code>.</>)}</div>}

            <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
              <SourceBadge source={r.descriptionSource} />
              <Pill tone={r.hasCodeConnect ? "ok" : "warn"}>{r.hasCodeConnect ? "Code Connect" : L("Code Connect 없음", "No Code Connect")}</Pill>
              <Pill>variant {r.variantCount}</Pill>
              <Pill>story {r.storyCount}</Pill>
            </div>

            {r.props.length ? (
              <div style={{ borderTop: "1px solid " + C.line, paddingTop: 8, fontSize: 11 }}>
                {r.props.map((p) => (
                  <div key={p.name} style={{ display: "flex", gap: 8, padding: "1px 0" }}>
                    <span style={{ fontFamily: MONO, fontWeight: 600, minWidth: 74 }}>{p.name}</span>
                    <span style={{ color: C.dim }}>{p.options.length ? p.options.join(" · ") : p.kind}</span>
                  </div>
                ))}
              </div>
            ) : <div style={{ borderTop: "1px solid " + C.line, paddingTop: 8, fontSize: 11, color: C.faint }}>{L("속성 없음", "No properties")}</div>}

            {r.states.length ? (
              <div style={{ fontSize: 11, color: C.faint }}>
                {L("상태", "States")} <span style={{ fontFamily: MONO }}>{r.states.join(", ")}</span> — {L("prop 이 아니라 CSS 의사클래스가 처리", "handled by CSS pseudo-classes, not props")}
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <H3>{L("분류 커버리지", "Taxonomy coverage")}</H3>
      <p style={{ color: C.dim, margin: "0 0 10px", maxWidth: 760 }}>
        {L(
          <>목록을 나열하는 것과 <strong>분류 체계 안에서 빈 칸을 보는 것</strong>은 다릅니다. 기준은 Apple HIG · Material · NN/g · WAI-ARIA 이며 <span style={{ fontFamily: MONO }}>taxonomy.json</span> 을 팀 목록으로 통째로 바꿔도 표가 그대로 따라옵니다.</>,
          <>Listing components is different from <strong>seeing the gaps within a taxonomy</strong>. The reference is Apple HIG · Material · NN/g · WAI-ARIA; replace <span style={{ fontFamily: MONO }}>taxonomy.json</span> with your team's list and the table follows.</>,
        )}
      </p>
      <Table head={[L("카테고리", "Category"), L("보유", "Have"), L("있는 것", "Present"), L("다음 후보", "Next candidates")]}>
        {COVERAGE.rows.map((r) => (
          <tr key={r.category}>
            <Td bold width={160}>{r.category}</Td>
            <Td width={90}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ display: "inline-block", width: 44, height: 5, borderRadius: 3, background: C.line, overflow: "hidden" }}>
                  <span style={{ display: "block", height: "100%", width: Math.round((r.haveCount / r.total) * 100) + "%", background: r.haveCount ? C.fg : "transparent" }} />
                </span>
                <span style={{ fontVariantNumeric: "tabular-nums", fontSize: 11, color: C.dim }}>{r.haveCount}/{r.total}</span>
              </div>
            </Td>
            <Td>
              {r.have.length
                ? <span style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>{r.have.map((h) => (
                    <Pill key={h.item} tone="ok">{h.item}{h.exact ? "" : " (" + h.name + ")"}</Pill>
                  ))}</span>
                : <span style={{ color: C.faint }}>{L("없음", "None")}</span>}
            </Td>
            <Td dim>{r.missing.slice(0, 6).join(" · ")}{r.missing.length > 6 ? L(" … 외 " + (r.missing.length - 6), " … and " + (r.missing.length - 6) + " more") : ""}</Td>
          </tr>
        ))}
      </Table>
      {COVERAGE.unclassified.length ? (
        <Note tone="warn">
          {L(
            <>분류하지 못한 컴포넌트 {COVERAGE.unclassified.length}개: <span style={{ fontFamily: MONO }}>{COVERAGE.unclassified.join(", ")}</span> — 이름이 표준 어휘와 다르거나 이 프로젝트 고유 컴포넌트입니다. <span style={{ fontFamily: MONO }}>taxonomy.json</span> 에 추가하세요.</>,
            <>{COVERAGE.unclassified.length} components could not be classified: <span style={{ fontFamily: MONO }}>{COVERAGE.unclassified.join(", ")}</span> — their names differ from the standard vocabulary or they are specific to this project. Add them to <span style={{ fontFamily: MONO }}>taxonomy.json</span>.</>,
          )}
        </Note>
      ) : null}

      <H3>{L("이 표가 비어 보인다면", "If this page looks empty")}</H3>
      <Table head={[L("증상", "Symptom"), L("원인", "Cause"), L("할 일", "What to do")]} width={840}>
        <tr><Td bold>{L("컴포넌트 0개", "0 components")}</Td><Td dim>{L("Figma 파일에 Component Set 이 없거나 범위를 좁게 읽음", "The Figma file has no Component Sets, or a narrow scope was read")}</Td><Td dim>{L("Figma 링크를 주고 AI에게 컴포넌트를 만들어 달라고 요청", "Give the AI a Figma link and ask it to build the component")}</Td></tr>
        <tr><Td bold>{L("variant 0", "0 variants")}</Td><Td dim>{L("Component Set 없이 낱개 Component 만 있음", "Only standalone components, no Component Sets")}</Td><Td dim>{L("Figma 에서 variant 로 묶기", "Combine them as variants in Figma")}</Td></tr>
        <tr><Td bold>{L("설명 없음", "No description")}</Td><Td dim>{L("Figma 컴포넌트 description 이 비어 있음", "The Figma component description is empty")}</Td><Td dim>{L(<>Figma 에서 채우거나 <span style={{ fontFamily: MONO }}>ai.enabled</span> 켜기</>, <>Fill it in Figma or turn on <span style={{ fontFamily: MONO }}>ai.enabled</span></>)}</Td></tr>
      </Table>

      <Note tone="info">
        {L(
          <>컴포넌트 구현 파일(<span style={{ fontFamily: MONO }}>.tsx</span> / <span style={{ fontFamily: MONO }}>.css</span>)은 <strong>한 번만</strong> 생성되고 이후 사람 소유입니다. story 와 Code Connect 는 매번 재생성되지만, 손댄 파일은 충돌로 보고만 하고 덮어쓰지 않습니다.</>,
          <>Component implementation files (<span style={{ fontFamily: MONO }}>.tsx</span> / <span style={{ fontFamily: MONO }}>.css</span>) are generated <strong>only once</strong> and then belong to people. Stories and Code Connect are regenerated every time, but edited files are only reported as conflicts and never overwritten.</>,
        )}
      </Note>
    </Shell>
  );
}

export const Catalog: Story = {
  name: "카탈로그",
  render: () => <CatalogPage />,
};
