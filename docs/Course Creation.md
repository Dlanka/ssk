### 6.9. Course Creation (Admin/Instructor)

#### 6.9.1. Overview
The Course Creation module enables Instructors and authorised Admins to design, structure, generate, review, and publish courses on the Ziksa platform. This module supports both **AI-** **assisted creation** and **manual authoring** while ensuring governance, review, and alignment with learning outcomes, assessments, and certification rules. The design of this module is derived from:

- Course Summary Page requirements

- Course Player (Modules, Lessons, Notes, Transcript)

- Assessment types (Module Quiz, Course Quiz, Assignment, Reflection)

- Certification & expiry logic
The goal is to ensure that **what is created here maps cleanly to what learners experience**.

### Roles & Access
Applicable roles:

- Instructor (Create / Edit Drafts)

- Org Admin (Create / Edit / Publish)

- Super Admin (Create / Edit/ Publish / Archive)
Permissions are controlled via Roles & Permissions setup, and can be set up accordingly.

#### 6.9.2. Courses Home (All Courses Page)
Ziksa shall provide a central All Courses page that lists courses and provides access to create, edit, review, publish, archive, and view course details (subject to permissions).

### Role-based Visibility

- **Admin (Org Admin / Super Admin)**

- Shall be able to view **all courses** within their scope.

- Super Admin can filter/switch organisations (if multi-org environment is
enabled).

- Shall be able to create a course from this page.

- **Instructor**

- Shall be able to view courses they created, and/or courses where they are listed
as an instructor (co-instructor), depending on permissions.

- Shall be able to create a course from this page.
Key principles:

- The user can view all the courses based on course title, course description, category,
tags, level and language.

- The user can create, edit or delete the course.

- The user can search and filter courses.

### All Courses Page

### Form Fields

|Atrt ibutes|Text<br>Control|Data Type|Mandatory|Data Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Page Title|Text<br>Label<br>(H1)|String|Yes|“All Courses”|System-<br>defned|None|
|Create Course<br>CTA|Buton|Acton|Yes|“Create Course”|System-<br>defned|Create<br>permission|
|Search<br>Courses|Search<br>Input|String|No|Free text|User<br>input|None|
|Organisaton<br>Filter|Single-<br>select<br>Dropdown|String|Conditonal|Org list|System-<br>defned|Super Admin<br>scope|
|Status Filter|Mult-select<br>Dropdown|Array(Enum)|No|Draf / In Review<br>/ <br>Published<br>/ <br>Actve / Archived|System-<br>defned|None|
|Availability<br>Filter|Single-<br>select<br>dropdown|Enum|No|Actve / Inactve /<br>All|System-<br>defned|None|
|Ownership<br>Mode Filter|Single-<br>select<br>Dropdown|Enum|No|Instructor-led<br>/ <br>Organisaton<br>course|System-<br>defned|None|
|Category Filter|Mult-select<br>Dropdown|Array(String)|No|Category list|Course<br>confg|Category<br>setup|
|Tags Filter|Mult-select<br>Dropdown|Array(String)|No|Tag list|Course<br>confg|Tag setup|
|Instructor<br>Filter|Mult-select<br>Dropdown|Array(User<br>ID)|Conditonal|Instructor list|User<br>directory|Role<br>= <br>Instructor|
|Atrt ibutes|Text<br>Control|Data Type|Mandatory|Data Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Sort By|Dropdown|Enum|No|Last Updated /<br>Created Date /<br>Title / Status|System-<br>defned|None|
|Courses<br>Table/Grid<br>Container|Table/Grid|Object|Yes|0..N courses|LMS<br>backend|User scope|
|Paginaton|Pager|Object|No|Page<br>size<br>10/25/50|System-<br>defned|Result count|

### Course Row/Card
The All Courses page shall show **two related indicators**:

- **Status** (Draft, In Review, Published, Archived)

- **Availability** (Active/Inactive) for published courses
Definitions:

- **Published** means visible in the catalogue (subject to permissions) but may be Active
or Inactive.

- **Active** means learners can enrol/start and the course appears in learner-facing
discovery/assignment flows.

- **Inactive** means published but not currently available to learners (hidden from learner
catalogue and cannot be started).

- **Archived** means removed from active operations and is read-only for historical/audit
purposes.

### Form Fields

|Attributes|Text<br>Control|Data Type|Mandatory|Data Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Course Title|Text<br>Label|String|Yes|Course title|Course<br>metadata|Course ID|
|Course<br>Thumbnail|Image|File|No|JPG/PNG|Course<br>metadata|Course ID|
|Status Badge|Badge|Enum|Yes|Draft / In Review /<br>Published /<br>Archived|System-<br>generated|Course state|
|Availability<br>Indicator|Label|Enum|Conditional|Active / Inactive|System-<br>generated|Status =<br>Published|
|Attributes|Text<br>Control|Data Type|Mandatory|Data Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Ownership<br>Badge|Badge|Enum|Yes|Instructor-led /<br>Organisation|Course<br>metadata|Ownership<br>mode|
|Category|Text<br>Label|String|No|Category name|Course<br>metadata|Category|
|Tags<br>(Preview)|Chips|Array(String)|No|Up to 3 tags|Course<br>metadata|Tags|
|Last Updated|Text<br>Label|DateTime|Yes|ISO datetime|System-<br>generated|Audit<br>metadata|
|Created By|Text<br>Label|String|Yes|User name|System-<br>generated|Creator ID|

### Business Rules:

- If Lifecycle Status = **Archived**, Availability Indicator is hidden and the row/card is
visually muted.

- If Lifecycle Status = **Draft** or **In Review**, Availability Indicator is hidden.

- If Lifecycle Status = **Published**, Availability Indicator must be shown as either **Active** or
**Inactive**.

### Buttons, Links & Icons

|Button /<br>Link / Icon<br>Label|OnClick<br>Event|Validation|Visible|Enabled|Navigate To|Dependencies|
|---|---|---|---|---|---|---|
|Create<br>Course|Open new<br>course<br>creation flow|Create<br>permission<br>required|Yes|Enabled if<br>permitted|Course Editor<br>(New Draft)|Role<br>permission|
|View (Eye)|View course<br>summary<br>(read-only)|None|Yes|Enabled|Course<br>Summary|Course ID|
|Edit (Pencil)|Edit course<br>draft/content|Must have<br>edit<br>permission;<br>not locked<br>by review|Conditional|Enabled if<br>permitted|Course Editor|Permission +<br>state|
|Delete<br>Course|Permanently<br>delete the<br>course and<br>all related<br>data|Course must<br>be Draf<br>only;<br>confrmaton<br>required|Conditonal|Enabled<br>only if<br>Draf|Same page<br>(removes row)|No learners +<br>Draf state|
|Submit for<br>Review|Submit<br>course|Validation<br>must pass|Conditional|Enabled if<br>permitted|In Review|Review policy<br>+ state|
|Button /<br>Link / Icon<br>Label|OnClick<br>Event|Validation|Visible|Enabled|Navigate To|Dependencies|
|---|---|---|---|---|---|---|
|Publish|Publish<br>course|Review<br>complete (if<br>required)|Conditional|Enabled if<br>permitted|Published/Active|Publish policy|
|Activate /<br>Deactivate|Toggle<br>course<br>availability<br>(Active ↔<br>Inactive)|Lifecycle<br>Status must<br>be<br>Published;<br>cannot<br>activate if<br>Archived|Conditional|Enabled if<br>permitted|Same page|Lifecycle<br>Status +<br>permission|
|Archive|Archive<br>course|Confirmation<br>required|Conditional|Enabled if<br>permitted|Archived state|Admin<br>permission|
|Filters<br>(Apply)|Apply filters|None|Yes|Enabled|Same page|None|
|Clear Filters|Reset filters|None|Yes|Enabled|Same page|None|

#### 6.9.3. Course Creation Entry Point
Courses can be created via:

1. Manual Course Creation (form-based)

2. AI-Course Builder (natural-language prompt – editable draft) (roadmap)
All courses start in the draft status. The Course Creation page consists of the following tabs:

- Basic Course Info

- Learning Outcomes & Skills

- Instructor Info

- Assessment Configuration

- Course Structure & Content

- Material Download & Access

- Certification Configuration

- Review Configuration

#### 6.9.4. Course Lifecycle States
The following are the states for course creation from the Admin and Instructor point of view:

|State|Description|
|---|---|
|Draf|Course is being created or edited.|
|In Review|S ubmited for mandatory human review.|
|Published|Approved and visible to admins and in the catalogue. May be actve or inactve.|
|Actve|Learners can enrol, start, and contnue the course.|
|Inactve|Temporarily unavailable to learners; progress preserved; blocks access for everyone,<br>including enrolled learners.|
|Archived|Retred from discovery (blocks new enrolments), but can optonally allow<br>grandfathered completon for already-enrolled/assigned learners.|

### Learner Impact: Active vs Inactive vs Archived
This section defines how each course state affects learner visibility, access, and progress.

|Aspect|Active|Inactive|Archived|
|---|---|---|---|
|Searchable / Discoverable|Yes|No|No|
|Visible in the Catalogue|Yes|No|No|
|Visible in My Courses|Yes|Yes (if enrolled/assigned)|Yes<br>(if<br>previously<br>enrolled/assigned)|
|Learner can start|Yes|No|No|
|Learner<br>can<br>contnue<br>(already enrolled)|Yes|No|Yes (grandfathered)|
|Assessments atemptable|Yes|No|Yes<br>for<br>grandfathered<br>learners (policy-based)|
|Progress editable|Yes|No|Yes<br>for<br>grandfathered<br>learners; read-only for others|
|Certfcates accessible|Yes|Yes|Yes|
|Intended use|Normal delivery|Temporary pause|Retre course; allow enrolled<br>learners to fnish|

### Deactivation Rules

- A Published course may be set to **Inactive** at any time, even if learners are enrolled or
mid-course.

- When a course is Inactive:

- Existing learner progress is preserved.

- Learners see the course in _My Courses_ with an unavailable state.

- No new enrolments or course starts are allowed.

- Inactive courses may be reactivated at any time by authorised roles.

### Archiving Rules
Archiving represents the end-of-life for a course **in discovery and new enrolment**, while preserving learner history.

### Default Archive Behaviour

- Archived courses:

- Are **not discoverable** and cannot be newly enrolled into.

- Remain visible in _My Courses_ only for learners who were previously enrolled or
assigned.

- Preserve completion history and certificates (if earned).

- **Grandfathered Completion Policy:** To support real-world learning continuity, Ziksa
shall support grandfathered completion for learners already enrolled/assigned at the moment of archiving.

- When a course is archived:

- **No new enrolments** are permitted.

- Learners with existing enrolment/assignment shall retain access to
Course content, Lessons, and assessments.

- Course remains **read-only for content editing** (admins/instructors
cannot modify learning material unless unarchived).

- **Grace Window (Policy-Based):** Organisations may configure an optional completion
grace window for archived courses: Example: “Allow learners 30 days to complete after archive or up to a year.

- After the grace window ends, remaining in-progress learners transition to
**Archived – Locked**.

### Learner States at Archive Time

- Completed learners: no impact.

- In Progress learners: show as **Archived – In Progress** and allow continuation
(grandfathered).

- Not Started but assigned/enrolled: may start during grace window (policy-based) or
remain visible but locked (org policy).

### Visibility Rules (Learner-Facing)

- Learners shall never see **Inactive** or **Archived** courses in search, browse,
recommendations, or catalogue views.

- Learners shall only see **Inactive** or **Archived** courses inside _My Courses_ if they were
previously enrolled or assigned.

- Inactive courses shall clearly display an informational message indicating the course is
temporarily unavailable.

- Archived courses shall clearly display an informational message indicating the course
is archived and whether the learner can continue:

- “Archived – you can continue and complete this course.” (grandfathered)

- “Archived – course locked.” (after grace window or policy lock)

#### 6.9.5. Basic Course Info
This section has all the basic details of the course, which must be added by an Admin or Instructor.

### Tab Behaviour

- This section is rendered as a **tab** within the Course Editor.

- Changes made in this tab are **local to the tab** until explicitly saved.

- Navigating away without saving shall trigger a **discard changes confirmation** .

### Form Fields

|Atrt ibutes|Text Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Course Title|Text Field|String|Yes|Max 120 chars|Admin/Instructor<br>input|Unique<br>within org|
|Subttle|Text Field|String|No|Max 160 chars|Admin/Instructor<br>input|None|
|Course<br>Descripton|Text Area|String|Yes|Max 160 chars|Admin/Instructor<br>input|None|
|Category|Dropdown|String|Yes|System<br>categories|Course confg|Category<br>setup|
|Sub-<br>Category|Dropdown +<br>Mult-Select<br>+ Add Sub-<br>category|String|No|Based on the<br>category<br>|Course confg +<br>Admin/Instructor<br>Input|Category<br>selected|
|Tags|Mult-select<br>+ Add Tags|Array|Yes||Admin/Instructor<br>input|Tag setup|
|Atrt ibutes|Text Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Level|Dropdown|Enum|Yes|Basic<br>/ <br>Intermediate /<br>Advanced|System-defned|None|
|Language|Dropdown|String|Yes|Language list|System-defned|None|
|Duraton|Numeric<br>Field|Integer|Yes|Hours<br>and<br>Minutes|System-calculated|Lessons<br>added|
|Course<br>Start Date|Date feld|Date|No|DD/MM/YYYY|Admin/Instructor<br>input|None|
|Course End<br>Date|Date feld|Date|No|DD/MM/YYYY|Admin/Instructor<br>input|None|
|Course<br>Start Time|Time feld|Time|No|MM:SS|Admin/Instructor<br>input|None|
|Course End<br>Time|Time feld|Time|No|MM:SS|Admin/Instructor<br>input|None|
|Course<br>Image|Image<br>Upload|File|Yes|JPG / PNG|Admin/Instructor<br>input|None|
|Course<br>Banner|Image<br>Upload|File|Yes|JPG / PNG|Admin/Instructor<br>input|None|
|Course<br>Video|Video Upload|File|No|MP4|Admin/Instructor<br>input|None|

### Buttons, Links & Icons (Applies to all tabs)

|Butot n /<br>Link / Icon<br>Label|OnClick Event|Validation|Visible|Enabled|Navigate<br>To|Dependencies|
|---|---|---|---|---|---|---|
|Save<br>Course|Save changes<br>made<br>within<br>the current tab|Tab-level<br>validaton rules|Yes|Enabled when<br>changes<br>are<br>detected|Stay<br>on<br>same tab|Unsaved<br>changes present|
|Cancel|Discard<br>unsaved<br>changes in the<br>current tab|Confrmaton<br>if<br>unsaved changes<br>exist|Yes|Always<br>enabled|Stay<br>on<br>same tab|Unsaved<br>changes|

#### 6.9.6. Learning Outcomes & Skills
This section defines what the learner will know, be able to do, or demonstrate by the end of the course.

### Form Fields

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|What Learners Will<br>Learn|Text Field<br>(list)|String|Yes|Acton-based<br>statements|Instructor<br>input|None|
|By The End Of The<br>Course, Learners Will<br>Be Able To:|Text Field<br>(list)|String|Yes|Acton-based<br>statements|Instructor<br>input|None|
|Skills Learners Will<br>Gain|Mult-<br>select|Array|Yes|Skill taxonomy|Course<br>confg|Skill setup|
|Useful for Roles Like|Mult-<br>select|Array|No|Designatons list|System-<br>defned|Org setup|

### Buttons, Links & Icons

|Butot n / Link /<br>Icon Label|OnClick Event|Validation|Visible|Enabled|Navigate<br>To|Dependencies|
|---|---|---|---|---|---|---|
|Save Learning<br>Outcomes<br>buton|Saves the learning<br>outcomes<br>and<br>refreshes the page|Mandatory<br>felds must be<br>added|Yes|Enabled|Same<br>secton|None|
|Cancel|Doesn’t save and<br>cancels all changes||Yes|Enabled|None|None|

#### 6.9.7. Instructor Information
A course may be created and delivered by an organisation or one or multiple instructors. Ziksa supports multi-instructor courses while preserving profile ownership, data integrity, and edit boundaries.

### Delivery Ownership
A course may be delivered in one of two modes:

1. **Instructor-led course** - delivered by one or more instructors.

2. **Organisation course** - created and owned by the organisation (e.g., HR mandatory
training) and may have **no individual instructor**. This section defines how the course creator selects the delivery mode and how instructor details are associated (or not associated) with the course.

|Ownership Mode|Description|Instructor<br>Required|Display on Course<br>Summary|
|---|---|---|---|
|Instructor-led|Course is delivered by one or more<br>instructors|Yes|Show instructor card(s)|
|Organisaton<br>course|Course<br>is<br>delivered<br>by<br>the<br>organisaton/HR|No|Show<br>the<br>organisaton<br>owner card|

When **Course Ownership Mode = Organisation course**:

- Instructor selector and instructor cards shall be hidden.

- The course summary shall display Organisation Owner instead of instructor(s).

- Any content in the course is treated as organisation-authored.
When **Course Ownership Mode = Instructor-led**, Ziksa supports one or multiple instructors while preserving profile ownership, data integrity, and edit boundaries.

- A course can have one or many instructors

- Instructor name and bio are pulled from the Instructor Profile, not duplicated

- An instructor can edit only their own bio, never another instructor’s

- Course creators can associate instructors, not modify their identity data

### Form Fields

### Ownership & Owner Display

|Atrt ibutes|Text<br>Control|Data Type|Mandatory|Data Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Course<br>Ownership<br>Mode|Radio /<br>Single-<br>select|Enum|Yes|Organisaton<br>Course<br>/ <br>Instructor-led<br>Course|System-<br>defned|None|
|Organisaton<br>Owner Name|Text<br>Label|String|Conditonal|e.g.,<br>“Company<br>Learning Team”|Org<br>profle /<br>System-<br>defned|Ownership<br>Mode<br>= <br>Organisaton<br>course|
|Organisaton<br>Owner<br>Descripton|Text<br>Label|String|Conditonal|e.g.,<br>“Training<br>content curated<br>by<br>your<br>organisaton.”|System-<br>defned|Ownership<br>Mode<br>= <br>Organisaton<br>course|
|Organisaton<br>Owner Logo|Image|PNG/JPG/SVG|Conditonal|Org logo|Org<br>profle|Ownership<br>Mode<br>=|
|Atrt ibutes|Text<br>Control|Data Type|Mandatory|Data Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|||||||Organisaton<br>course|

### Instructor-led

|Atrt ibutes|Text Control|Data<br>Type|Mandatory|Data<br>Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Instructor<br>Selector|Mult-select<br>Dropdown<br>(Searchable)|Array<br>(User IDs)|Yes|Instructor<br>list|Instructor<br>directory|Ownership<br>Mode<br>= <br>Instructor-led|
|Instructor<br>Card<br>Container|Card / List|Object|Yes|1 <br>per<br>instructor|System-<br>generated|Instructor<br>selected|
|Primary<br>Instructor<br>Flag|Radio / Badge|Boolean|Yes|True<br>/ <br>False|System-<br>generated|First<br>instructor<br>added|

### Instructor Display (Read-Only)

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Instructor<br>Name|Text Label|String|Yes|Profle name|User profle|Instructor ID|
|Instructor<br>Photo|Image|PNG/JPG|No|Profle photo|User profle|Instructor ID|
|Instructor Role<br>Label|Badge|String|No|Primary / Co-<br>Instructor|System-<br>generated|Instructor<br>order|

### Editing Rules

|Scenario|Behaviour|
|---|---|
|Course creator viewing their own instructor card|“Edit Bio” acton visible (self only)|
|Course creator viewing another instructor's card|Read-only; no edit actons|
|Instructor edits own profle|Bio updates across all associated courses|
|Instructor removed from the course|Removed from the course display only|

### Buttons, Links & Icons

|Butot n / Link<br>/ Icon Label|OnClick<br>Event|Validation|Visible|Enabled|Navigate<br>To|Dependencies|
|---|---|---|---|---|---|---|
|Ownership<br>Mode<br>Selector|Set<br>ownership<br>mode|Must select one|Yes|Enabled|Same<br>secton|None|
|Add<br>Instructor(s)|Open<br>instructor<br>selector|Ownership Mode<br>= Instructor-led|Conditonal|Enabled|Instructor<br>selector|User directory<br>access|
|Remove<br>Instructor (X)|Remove<br>instructor<br>from course|If<br>primary<br>Instructor<br>is<br>removed,<br>the<br>system<br>should<br>nudge the user to<br>make an instructor<br>as primary|Conditonal|Enabled|Same<br>secton|Instructor(s)<br>selected|
|Mark<br>as<br>Primary|Set<br>as<br>primary<br>instructor|Selected<br>instructor must be<br>in the list|Conditonal|Enabled<br>(admins<br>only)|Same<br>secton|Admin<br>permission|
|Edit|Navigate to<br>profle edit|User = instructor|Conditonal|Enabled|Instructor<br>Profle|Ownership<br>Mode<br>= <br>Instructor-led|

#### 6.9.8. Assessment Configuration
This section defines how admins/instructors configure rules for each assessment type directly within course creation. The goal is to give admin/instructors explicit control over completion logic, attempts, grading, and feedback, while enforcing system-level guardrails. Assessment rules are configured on a per-assessment basis, not globally.

### Assessment Rule Configuration Model

- When an admin/instructor clicks add an assessment, the system shall display a Rule
Configuration Panel specific to the selected assessment type.

- Rules are grouped into:

- Completion rules

- Attempt & retry rules

- Feedback & visibility rules

- Review & grading rules (where applicable)

- Rules are validated at:

- Save Assessment

- Submit for Review

- Publish

### Assessment State Machine (All Types)

|State|Description|
|---|---|
|Draf|Assessment is being confgured|
|Published|Available to learners|
|In Progress|Learner has started|
|Submited|Learner submited response|
|Pending Review|Awaitng instructor grading (Assignment & Refecton)|
|Passed|Assessment completed successfully|
|Failed|Atempt failed|
|Locked|Max atempts exceeded; cooldown actve|

State Transition Rule:

- On submit → state = Submitted

- On learner return → display state = Pending Review

- Instructor action determines Passed / Failed

### Business Rules

- Assessment rules are locked until a learner enrols or is assigned the course.

- Attempt limits and cooldowns are system-enforced.

- Course completion requires all mandatory assessments to be passed.

- Assignments and Reflections always require human review.

- AI cannot auto-grade Assignments or Reflections.

- Review timestamps and the reviewer's identity must be logged.

### Form Fields

### Rule Configuration – Common Fields (All Assessment Types)

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data<br>Source|Data Dependency|
|---|---|---|---|---|---|---|
|Assessment<br>Type|Mult-<br>select<br>box|Enum|Course Quiz is<br>mandatory<br>for<br>every course|Module Quiz<br>Course Quiz<br>Assignment<br>(roadmap)<br>Refecton<br>(roadmap)|System-<br>defned|Placement rules|
|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data<br>Source|Data Dependency|
|---|---|---|---|---|---|---|
|Completon<br>Required|Toggle|Boolean|Yes|Yes / No|System-<br>defned|Course completon<br>logic<br>If Yes, the Learner<br>must atempt the<br>assessment.<br>If No, the learner<br>can skip it.|
|Instructons|Rich Text<br>Editor|String|Yes|Learner-<br>facing<br>instructons|Instructor<br>input|None|

### Attempt & Retry Rules (All Assessment Types)

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data<br>Source|Dependency|
|---|---|---|---|---|---|---|
|Atempt<br>Limit|Numeric<br>Field|Integer|Yes|Unlimited to 10<br> <br>Default:<br>Module<br>Quiz:<br>Unlimited;<br>Course Quiz: Max 3<br>Assignment<br>& <br>Refecton: Max 2|None|System-enforced<br>caps|
|Cooldown<br>Period|Numeric<br>Field|Integer<br>(Days)|Conditonal|None to 31 days<br> <br>Default:<br>Module Quiz: No<br>cooldown<br>Course<br>& <br>Assignment:<br>21<br>days<br>Refecton: 3 days|None|Triggered<br>afer<br>max failures|

### Question Behaviour (Only for Module & Course Quiz)

|Atrt ibutes|Text Control|Data Type|Mandatory|Data Values|
|---|---|---|---|---|
|Randomise Questons|Toggle|Boolean|No|Yes / No|
|Randomise Optons|Toggle|Boolean|No|Yes / No|

### Completion Rules (Module & Course Quiz)

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data<br>Values|Data<br>Source|Dependency|
|---|---|---|---|---|---|---|
|Passing<br>Score<br>Required|Toggle|Boolean|Conditonal|Yes / No|None|Mandatory for Course<br>Quiz|
|Passing Score (%)|Numeric<br>Field|Integer|Conditonal|0–100|None|Enabled only if passing<br>required|

### Completion Rules (Assignment & Reflection)

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data<br>Values|Data<br>Source|Dependency|
|---|---|---|---|---|---|---|
|Passing<br>Score<br>Required|Toggle|Boolean|Conditonal|Yes / No|None||
|Overall Score<br>Matrix|Text Label|Label|Conditonal||None|Enabled only if passing<br>is required|
|Score|Numeric<br>Field|Integer|Conditonal|0–100|None|Enabled only if passing<br>is required and based<br>on the above record|
|Descripton|Text feld|String|No|Instructor<br>input|None|-|
|Grade|Text Field|Char|Conditonal|A, B, D|None|Enabled only if passing<br>is required|
|Pass/Fail Grade|Enum|Boolean|Conditonal|Pass<br>Fail|None|Enabled only if passing<br>is required|

### Course Completion Logic
Defines how multiple assessments combine to determine overall course completion and certification eligibility.

### Business Rules:

- The score field is a range score for course grading purposes. The score for the whole
matric must be between 0 and 100.

- The maximum score matrix of the 1 [st] record will always be 100, i.e., 80 to 100.

- The maximum score matrix of the second record = min range of the first score – 1, i.e.,
65 to 79.

|Atrt ibute|Text Control|Data Type|Mandatory|Data<br>Values|Data<br>Source|Dependency|
|---|---|---|---|---|---|---|
|Completon<br>Mode|Mult-select|Array(Assessment<br>ID)|Conditonal|Assessment<br>list|System-<br>defned|Completon<br>Mode<br>=|
|Atrt ibute|Text Control|Data Type|Mandatory|Data<br>Values|Data<br>Source|Dependency|
|---|---|---|---|---|---|---|
|||||||Selected<br>Required|
|Overall<br>Score<br>Matrix|Label|String|Yes|-|System-<br>defned|-|
|Score|Numeric Field|Integer|Conditonal|0–100||Enabled only<br>if passing is<br>required and<br>based on the<br>above record|
|Descripton|Text feld|String|No||Instructor<br>input|-|
|Grade|Text Field|Char|Conditonal|A, B, D||Enabled only<br>if passing is<br>required|
|Pass/Fail<br>Grade|Enum|Boolean|Conditonal|Pass<br>Fail||Enabled only<br>if passing is<br>required|

### Button, Link & Icon

### Course Completion Logic

|Butot n / Link /<br>Icon Label|OnClick<br>Event|Validation|Visible|Enabled|Navigate To|Dependencies|
|---|---|---|---|---|---|---|
|Add opton|Adds a row||Yes|Enabled|New row||
|Edit|Edit the row|Record<br>must<br>be saved|Yes<br>if<br>added|Yes|Edit row|Record must be<br>saved|
|Remove|Removes<br>the row|None|Yes|Yes|Confrmaton<br>pop-up|A row must be<br>added|

#### 6.9.9. Course Structure & Content

## 1. Course Content

### Hierarchy
Course → Modules → Lessons → Assessments The Course Structure tab is the **primary authoring canvas** where instructors build learning flow. It supports:

- Creating, editing, reordering, and deleting modules

- Creating, editing, reordering, and deleting lessons within modules

- Creating assessments at:

- Module level (Module Quiz)

- Course level (Course Quiz, Assignment, Reflection)
All actions are **draft-safe** and reversible until the course is published.

### Module Management
To create a module:

- Admin/Instructor clicks **Add Module** within the Course Structure tab.

- Module pop-up UI appears.

- Admin/Instructor clicks Save.

- Module block appears:

- Module title must follow this template: Module [Number]: Module Title. E.g.
Module 01: Introduction to AI.

### Business Rules

- If Module Quiz has been selected in the Assessment Configuration, then Module Quiz
must be automatically added to every module after the last lesson.

- Create Quiz functionality will not be shown in the module block once a Module Quiz
has been create.

- Only one Module Quiz can be added for a module.

- Once the Admin/Instructor deletes the Module Quiz, the Create Quiz option will be
activated.

### Form Fields

### Module Course Structure

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data Dependency|
|---|---|---|---|---|---|---|
|Arrow|Icon|Acton|Yes|Expand<br>Hide|System-defned|Module<br>must<br>be<br>created|
|Reorder|Drag<br>Handle|Acton|Yes|-|System-defned|More<br>than<br>one<br>module<br>must<br>be<br>created|
|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data Dependency|
|---|---|---|---|---|---|---|
|Module<br>Title|Text<br>Label|String|Yes|Module [No]:<br>[Module<br>Title]|Module Title|Course ID + Module<br>ID|
|Create<br>Lesson|Icon|Acton|Yes|-|System-defned|Module<br>must<br>be<br>created|
|Preview|Icon|Acton|Yes|-|System-defned|Module<br>must<br>be<br>created|
|Edit|Icon|Acton|Yes|-|System-defned|Module<br>must<br>be<br>created|
|Delete|Icon|Acton|Yes|-|System-defned|Module<br>must<br>be<br>created|

### Module Pop-up

|Atrt ibutes|Text Control|Data<br>Type|Mandatory|Data<br>Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Module Title|Text Field|String|Yes|Free text|Instructor<br>input|Course ID|
|Module<br>Descripton|Text Editor|String|Yes|Free text|Instructor<br>input|None|
|Module Order|Hidden<br>Numeric|Integer|Yes|Auto|System-<br>generated|Drag & drop|

### Buttons, Links & Icons

|Butot n /<br>Link / Icon<br>Label|OnClick Event|Validation|Visible|Enabled|Navigate<br>To|Dependencies|
|---|---|---|---|---|---|---|
|Save Module|Save current item|Field<br>validaton|Yes|Enabled<br>when<br>valid|Course<br>Structure<br>page|Unsaved<br>changes|
|Cancel|Discard changes|Confrmaton|Yes|Enabled|Course<br>Structure<br>page|Unsaved<br>changes|
|Create<br>Lesson|Create<br>a <br>lesson<br>under a module|Module<br>exists|Yes|Enabled|Lesson<br>pop-up|Module ID|
|Preview (eye<br>icon)|Preview<br>module<br>page|None|Yes|Enabled|Preview<br>module<br>page|Course ID|
|Create Quiz|Create assessment|Placement<br>rules|Yes|Enabled|Create<br>Module<br>Quiz|Module Quiz|
|Edit|Edit module details|None|Yes|Enabled|Module<br>page|Draf/Publish<br>state|
|Butot n /<br>Link / Icon<br>Label|OnClick Event|Validation|Visible|Enabled|Navigate<br>To|Dependencies|
|---|---|---|---|---|---|---|
|Delete|Remove<br>module;<br>All<br>lessons<br>and<br>module quizzes will<br>be deleted.|Double<br>confrmaton;<br>rules apply|Conditonal|Enabled|Course<br>structure<br>page|Draf/Publish<br>state|
|Drag Handle|Reorder item|None|Yes|Enabled|Same tab|Drag & drop|
|Arrow icon|Expand/Hide|None|Visible|Enabled|Same tab|-|

### Lesson Management
How to create a lesson:

- Admin/Instructor clicks Create Lesson.

- Create Lesson pop-up appears.

- Adds details and click Save Lesson.

- Lesson block appears:

- Lesson title must follow this template: Lesson [Number]: Lesson Title. E.g.
Lesson 01: What is AI?

### Business Rules

- Need to show the lesson type label once the lesson has been saved.

- If a video has been uploaded, the video URL cannot be added. If a video URL has been
added, then the video file cannot be uploaded.

- If audio has been uploaded, the audio URL cannot be added. If an audio URL has been
added, then the audio file cannot be uploaded.

- Lesson duration is taken from the Video or Audio and auto-calculated based on the
following logic: _Lesson Duration = Total Word Count + Video/Lesson / Average WPM (200 words per_ _minute)._

### Form Fields

### Lesson Course Structure

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data Dependency|
|---|---|---|---|---|---|---|
|Reorder|Drag<br>Handle|Acton|Yes|-|System-defned|More than one lesson<br>must be created|
|Lesson<br>Title|Text<br>Label|String|Yes|Lesson [No]:<br>[Lesson Title]|Lesson Title|Course ID + Lesson ID|
|Lesson<br>Type|Text<br>Label|String|Yes|Video<br>Audio<br>Text|Lesson<br>Type<br>from<br>Lesson<br>Pop-up|Lesson<br>must<br>be<br>created|
|Preview|Icon|Acton|Yes|-|System-defned|Lesson<br>must<br>be<br>created|
|Edit|Icon|Acton|Yes|-|System-defned|Lesson<br>must<br>be<br>created|
|Delete|Icon|Acton|Yes|-|System-defned|Lesson<br>must<br>be<br>created|

### Lesson Pop-up

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data<br>Source|Data Dependency|
|---|---|---|---|---|---|---|
|Lesson Title|Text Field|String|Yes|Free text|Instructor<br>input|Module ID|
|Lesson Type|Dropdown|Enum|Yes|Video<br>Audio<br>Text|System-<br>defned|None|
|Video<br>Upload|File / URL|String|Conditonal|MP4 (popular<br>formats)|Instructor<br>input|Lesson type = Video<br>and the url has not<br>been added|
|Video URL|URL|Link|Conditonal|Streaming<br>URL|Instructor<br>input|Lesson type = Video<br>and the video hasn’t<br>been uploaded|
|Audio<br>Upload|File|String|Conditonal|MP3 (popular<br>formats)|Instructor<br>input|Lesson type = Audio<br>and url has not been<br>added|
|Audio URL|URL|Link|Conditonal|Streaming<br>URL|Instructor<br>input|Lesson type = Audio<br>and the audio hasn’t<br>been uploaded|
|Text Editor|Rich Text|String|Conditonal|Markdown /<br>HTML|Instructor<br>input|Lesson type = Text|
|Lesson<br>Descripton|Text feld|String|No|Free test|Instructor<br>input|None|
|Transcript|Text Label|Object|No|Transcript<br>text|Auto-<br>generated|Video/Audio exists|
|Lesson<br>Duraton|Numeric|Integer|Yes|Minutes|Auto-<br>calculated|Content added|
|Lesson Order|Hidden|Integer|Yes|Auto|System-<br>generated|Drag & drop|
|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data<br>Source|Data Dependency|
|---|---|---|---|---|---|---|
|Preview|Icon|Acton|Yes|-|System-<br>defned|Create lesson contents|

### Buttons, Links & Icons

|Butot n /<br>Link / Icon<br>Label|OnClick Event|Validation|Visible|Enabled|Navigate<br>To|Dependencies|
|---|---|---|---|---|---|---|
|Save|Save lesson|Field<br>validaton|Yes|Enabled<br>when<br>valid|Same page<br>+ <br>saved<br>successfully<br>toast|Unsaved<br>changes|
|Cancel|Discard changes|None|Yes|Enabled|Course<br>Structure<br>page|Unsaved<br>changes|
|Preview (eye<br>icon)|Preview<br>lesson<br>page|None|Yes|Enabled|Preview<br>lesson page<br>(course<br>player)|Course ID +<br>Lesson ID|
|Edit|Edit lesson details|None|Yes|Enabled|Lesson pop-<br>up|Draf/Publish<br>state|
|Delete|Remove lesson|Confrmaton|Yes|Enabled|Course<br>structure<br>page|Draf/Publish<br>state|
|Drag Handle|Reorder item|None|Yes|Enabled|Same page|Drag & drop|
|Arrow icon|Expand/Hide|None|Visible|Enabled|Same page|-|

### Assessment Creation (Module & Course Level)
Assessments are created inside the course structure.

### Where Assessments Can Be Added

|Assessment Type|Placement|
|---|---|
|Module Quiz|Inside a specifc module|
|Course Quiz|At course root level|
|Assignment (roadmap)|At course root level|
|Refecton (roadmap)|At course root level|

### To create a Module Quiz:

- Instructor clicks **Create Quiz or Add Quiz icon**

- Create Quiz pop-up appears.

- Instructor add in the details and questions and clicks Save.

### To create a Course Quiz:

- Instructor clicks **Add Quiz icon on the course quiz block.**

- Create Quiz pop-up appears.

- Instructor add in the details and questions and clicks Save.

### Form Fields

### Create Quiz Pop-Up (Module & Course Quiz Only)

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data<br>Source|Data Dependency|
|---|---|---|---|---|---|---|
|Add<br>Queston|Buton|Acton|Yes|-|System-<br>defned|None|
|Queston<br>Title|Label|String|Yes|Free text|Instructor<br>input|Queston Title|
|Queston<br>Title|Text feld|String|Yes|Free text|Instructor<br>input|None|
|Queston<br>Type|Label|String|Yes|MCQ<br>True/False<br>Mult-select<br>Image MCQ<br>Image<br>Mult-<br>select|Instructor<br>input|Queston Type|
|Queston<br>Type|Dropdown|Enum|Yes|MCQ<br>True-False<br>Mult-select<br>Image MCQ<br>Image<br>Mult-<br>select|Instructor<br>input|None|
|Add Opton|Buton|Acton|Yes<br>but<br>conditonal||Instructor<br>selecton|Queston Type|
|Image<br>Upload|Buton|Acton|Yes|Image|Instructor<br>selecton|Queston Type =<br>Image MCQ and<br>Image Mult-select|
|Mark<br>as<br>Correct|Selector|Object|Yes|Opton(s)|Instructor<br>selecton|Queston type|
|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data<br>Source|Data Dependency|
|---|---|---|---|---|---|---|
|Explanaton<br>(optonal)|Text Area|String|No|Explanaton text|Instructor<br>input|Assessment<br>= <br>Module Quiz (not<br>there for Course<br>Quiz)|
|Preview|Icon|Acton|Yes|-|System-<br>defned||

### Question Type Behaviour Rules

|Question<br>Type|Min Answer<br>Options|Max Answer<br>Options|Options Auto-<br>Generated|Image<br>Uploader<br>Displayed|“Mark as Correct” Rules|
|---|---|---|---|---|---|
|MCQ|Min 3|Instructor-<br>defned|Yes (default 3)|No|**Only 1** opton can be<br>marked as correct|
|Mult-select|Min 3|Instructor-<br>defned|Yes (default 3)|No|**More than 1** opton can<br>be marked as correct|
|Image MCQ|Min 3|Instructor-<br>defned|Yes (default 3)|Yes|**Only 1** opton can be<br>marked as correct|
|Image Mult-<br>select|Min 3|Instructor-<br>defned|Yes (default 3)|Yes|**More than 1** opton can<br>be marked as correct|
|True/False<br>(Boolean)|Exactly 2|Exactly 2|Yes (True / False<br>auto-generated)|No|**Only 1** opton can be<br>marked as correct|

### Create Quiz Pop-Up Settings

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data Dependency|
|---|---|---|---|---|---|---|
|Instructons|Rich<br>Text|String|Yes|Guidance<br>text|Instructor input|None|
|Atempt<br>Limit|Numeric<br>Field|Integer|Yes|Unlimited to<br>10<br> <br>Default:<br>Module Quiz:<br>Unlimited;<br>Course Quiz:<br>Max 3|Assessment<br>Confguraton<br>page based on<br>Module<br>or<br>Course Quiz|Derives data from<br>the<br>assessment<br>confguraton page,<br>but can be changed<br>locally per module<br>quiz (doesn’t apply<br>for course quiz as<br>there is only one)|
|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data Dependency|
|---|---|---|---|---|---|---|
|||||Assignment<br>& Refecton:<br>Max 2|||
|Cooldown<br>Period|Numeric<br>Field|Integer<br>(Days)|Conditonal|None to 31<br>days<br> <br>Default:<br>Module Quiz:<br>No cooldown<br>Course<br>& <br>Assignment:<br>21 days<br>Refecton: 3<br>days|Triggered afer<br>max failures|Derives data from<br>the<br>assessment<br>confguraton page,<br>but can be changed<br>(doesn’t apply for<br>course quiz as there<br>is only one)|
|Randomise<br>Questons|Toggle|Boolean|No|Yes / No|Assessment<br>Confguraton<br>page based on<br>Module<br>or<br>Course Quiz|Derives data from<br>the<br>assessment<br>confguraton page,<br>but can be changed<br>(doesn’t apply for<br>course quiz as there<br>is only one)|
|Randomise<br>Optons|Toggle|Boolean|No|Yes / No|Assessment<br>Confguraton<br>page based on<br>Module<br>or<br>Course Quiz|Derives data from<br>the<br>assessment<br>confguraton page,<br>but can be changed<br>(doesn’t apply for<br>course quiz as there<br>is only one)|
|Passing<br>Score<br>Required|Toggle|Boolean|Conditonal|Yes / No|Assessment<br>Confguraton<br>page based on<br>Module<br>or<br>Course Quiz|Derives data from<br>the<br>assessment<br>confguraton page,<br>but can be changed<br>(doesn’t apply for<br>course quiz as there<br>is only one)|
|Passing<br>Score (%)|Numeric<br>Field|Integer|Conditonal|0–100|Assessment<br>Confguraton<br>page based on<br>Module<br>or<br>Course Quiz|Derives data from<br>the<br>assessment<br>confguraton page,<br>but can be changed<br>(doesn’t apply for<br>course quiz as there<br>is only one)|

### Assignment-Specific Form Fields (roadmap)

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Submission<br>Upload|File<br>Upload|File|Yes|File Upload|Instructor<br>input|Assignment|
|Allowed<br>File<br>Types|Mult-<br>select|Array|Yes|PDF,<br>DOCX,<br>ZIP, etc.|System-<br>defned|Assignment|
|Max File Size|Numeric|Integer|Yes|20 MB|System-<br>defned|Assignment|

### Reflection-Specific Form Fields (roadmap)

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Refecton<br>Response Container|Form<br>Secton|Object|Yes|1..N prompts|System-<br>defned|Assessment<br>actve|
|Prompt/Queston|Text feld|String|Yes|Open-ended<br>questons|Instructor-<br>defned|Assessment ID|
|Response Text (per<br>prompt)|Text Area|String|Yes|Max characters<br>(e.g. 2000)|Learner<br>input|Prompt ID|

### Buttons, Links & Icons

|Butot n /<br>Link / Icon<br>Label|OnClick Event|Validation|Visible|Enabled|Navigate<br>To|Dependencies|
|---|---|---|---|---|---|---|
|Save|Save quiz|Field<br>validaton|Yes|Enabled<br>when<br>valid|Same page<br>+ <br>saved<br>toast<br>successfully|Unsaved<br>changes|
|Cancel|Discard changes|None|Yes|Enabled|Course<br>Structure<br>page|Unsaved<br>changes|
|Preview (eye<br>icon)|Preview<br>lesson<br>page|None|Yes|Enabled|Preview<br>quiz|Course ID +<br>Quiz ID|
|Add Quiz|Edit quiz|None|Yes|Enabled|Quiz<br>pop-<br>up|Draf/Publish<br>state|
|Delete|Remove quiz|Confrmaton|Yes|Enabled|Course<br>structure<br>page|Draf/Publish<br>state|

## 2. Course Versioning & Change Management
This section defines how to prevent disruption when editing Active courses. Each course has:

- Version ID (e.g., v1.0, v1.1, v2.0)

- Version Type (Major / Minor)

- Version Status (Draft / Published)

### Editing Active Courses
When editing a Published/Active course:

1. System creates a Draft copy.

2. Instructor edits Draft.

3. On Publish → New Version created.
Existing learners remain tied to the enrolled version.

### Minor vs Major Changes

- **Minor Change (v1.0 → v1.1)**

- Examples:

- Typo fixes

- Clarifications

- Additional optional resources

- Behaviour:

- Can auto-apply to enrolled learners.

- Progress preserved.

- **Major Change (v1.x → v2.0):**

- Examples:

- Module structure changes

- New assessments

- Pass mark change

- Completion logic change

- Behaviour:

- Existing learners remain on the enrolled version.

- New learners use the latest version.

### Learner Impact Matrix

|Scenario|Existing Learners|New Learners|
|---|---|---|
|Minor Update|Auto-updated|Latest|
|Major Update|Remain on the previous version|Latest|
|Archived Version|Contnue (if enrolled)|Not allowed|

### Version Governance Rules

- Version history must be logged.

- Assessment rule changes automatically classify as Major.

- Completion logic changes automatically classify as Major.

- The instructor cannot modify the published version directly unless access has been
given.

#### 6.9.10. Material Download & Access
This section allows the admin/instructor to determine material download access.

|Atrt ibute|Control Type|Data Type|Mandatory|Values|Dependency|
|---|---|---|---|---|---|
|Allow Resource Downloads|Toggle|Boolean|Yes|Yes / No|Admin default|
|Allow Download All|Toggle|Boolean|No|Yes / No|If resources exist|

### Business Rules

- Defaults inherited from Admin Setup.

- Instructor override allowed only if permission granted.

- If disabled → download icons hidden in course player.

#### 6.9.11. Certification Configuration (Course Level)

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Certfcaton<br>Enabled|Toggle|Boolean|Yes|Yes / No|Default / override|Setup policy|
|Certfcate<br>Type|Radio<br>Buto|Boolean|Yes|Digital<br>Printed||Setup policy<br>If no, a physical<br>Certfcate<br>is<br>given|
|Certfcate<br>Validity<br>Period|Numeric|Integer|No|Unlimited<br>6 months<br>12 months<br>24 months<br>Custom|Instructor input|Certfcaton<br>enabled|
|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Upload<br>Certfcate|File<br>Upload|Image|Conditonal||Instructor input|If cerfcate is<br>enabled<br>and<br>auto-<br>generated|
|Set<br>Certfcaton<br>Placeholders|Drag||Conditonal,<br>once<br>uploaded|Full Name<br>Organisaton<br>Name<br>Course Title<br>Course<br>Completed<br>Date<br>Signature 1<br>Signature 2||Once image is<br>uploaded|
|Upload<br>Signature|File<br>Upload|Image|Conditonal||Admin/Instructor<br>upload|If<br>signature<br>placeholders<br>have<br>been<br>added|

### Business Rules

- If Certificate Validity Period = Unlimited, the certificate never expires.

- If Certificate Validity Period = Fixed Duration, per-learner certificate expiry date =
Certificate Issue Date + Validity Period.

#### 6.9.12. Review Configuration
Under: **Course Creation → Reviews** Default settings will come from the Admin Setup. However, the admin/instructor can override at the course level.

|Atrt ibute|Control<br>Type|Data<br>Type|Mandatory|Data<br>Values|Dependency|
|---|---|---|---|---|---|
|Reviews Enabled|Toggle|Boolean|Conditonal|Yes / No|Use Default = No|
|Use Default Review Policy|Toggle|Boolean|Yes|Yes / No|None|
|Allow Star Ratng|Toggle|Boolean|Conditonal|Yes / No|Override<br>enabled|
|Allow Writen Review|Toggle|Boolean|Conditonal|Yes / No|Override<br>enabled|
|Require<br>Completon<br>Before<br>Review|Toggle|Boolean|Conditonal|Yes / No|Override<br>enabled|

### Business Rule:

- If “Reviews Enabled” = No → All course-level controls disabled.

- If "Use Default Review Policy" = Yes → All course-level controls disabled.

### Learner Review Visibility Rules

|Learner Status|Can View Reviews|Can Submit Review|Review Mode|
|---|---|---|---|
|Not Enrolled|Yes|No|Read-only|
|Enrolled (Not Started)|Yes|No|Read-only|
|In Progress|Yes|Conditonal (based on confg)|Editable|
|Completed|Yes|Yes (if allowed)|Editable|
|Failed|Yes|Conditonal|Editable|

### Review State

|State|Description|
|---|---|
|Draf|Learner typing review|
|Submited|Learner submited|
|Published|Visible to others|
|Edited|Version updated|
|Deleted|Deleted|
