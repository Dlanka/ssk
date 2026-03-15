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

### 6.10. Courses (Learner Experience)

#### 6.10.1. Course Summary Page

## 1. Overview
The Course Summary page provides a **high-level overview of a course before enrolment or** **after the Learner has been assigned**. It helps learners make an informed decision by presenting the course intent, structure, effort, relevance, and outcomes — without overwhelming them with detail. This page is accessed when the learner clicks **“View Course”** from:

- Recommendation lanes

- Course listings

- Assigned courses

- Search results
The Course Summary page shall:

- Clearly communicate **course value and outcomes**

- Set expectations on **duration, level, format, and assessments**

- Provide a **single clear primary action** (Enrol/Start Course/Continue/View
Certificate/Completed)

## 2. Page Layout

- Course Header (Hero)

- Course Info

- Course Structure & Content Preview

- Instructor

- Assessment & Certification

- Recommendations

- Learning Pathway (roadmap)

- Reviews

## 3. Course Header & Overview
This section should display all the important, high-level information about the course.

### Business Rules

- If the Learner has not been assigned to a course, the button should be displayed as
Enrol.

- If the Learner has been assigned to a course, the button should be displayed as Start
Course.

- The Assigned badge must be displayed if the organisation has assigned the Learner a
course. The Enrolled badge must be displayed if the Learner has enroll itself to the course.

- If the Learner has started the course, the button should be displayed as Continue.

- If the Learner has completed the course and the certification for the course exists/is
enabled, the button should be displayed as View Certification.

- If the Learner has completed the course and no certification exists, the button will be
labelled as Completed and shall not have an action.

- If the Course is part of a learning path, the learning path badge must be displayed. It
should be clickable and must direct (scroll down) to the Learning Pathway section.

- Instructor Name and Profile should be clickable and must direct (scroll down) to the
Instructor section.

- Category and Tags should be clickable and must direct the Learner to a new tab with
courses filtered by that particular category or tag.

### Learner Course Action & Behaviour

|Assignment<br>State|Course<br>Progress<br>State|Certification<br>Exists|Primary<br>Butot n Label|Primary<br>Butot n<br>Action|Badge<br>Displayed|Notes|
|---|---|---|---|---|---|---|
|Not<br>Assigned|Not Started|N/A|**Enrol**|Enrol<br>learner into<br>course|**None**|Default state for<br>self-enrol<br>courses|
|Assigned by<br>Org|Not Started|N/A|**Start Course**|Launch<br>course (frst<br>lesson)|**Assigned**|Course<br>is<br>mandatory<br>or<br>recommended|
|Self-<br>Enrolled|Not Started|N/A|**Start Course**|Launch<br>course (frst<br>lesson)|**Enrolled**|Learner opted in<br>voluntarily|
|Assigned by<br>Org|In Progress|N/A|**Contnue**|Resume last<br>accessed<br>lesson|**Assigned**|Assigned<br>state<br>remains visible|
|Self-<br>Enrolled|In Progress|N/A|**Contnue**|Resume last<br>accessed<br>lesson|**Enrolled**|Self-enrol<br>state<br>remains visible|
|Assigned by<br>Org|Completed|Yes|**View**<br>**Certfcaton**|Open<br>certfcate<br>viewer|**Assigned**|Certfcaton<br>available|
|Self-<br>Enrolled|Completed|Yes|**View**<br>**Certfcaton**|Open<br>certfcate<br>viewer|**Enrolled**|Certfcaton<br>available|
|Assigned by<br>Org|Completed|No|**Completed**|No<br>acton<br>(disabled)|**Assigned**|Completon<br>without<br>certfcaton|
|Self-<br>Enrolled|Completed|No|**Completed**|No<br>acton<br>(disabled)|**Enrolled**|Completon<br>without<br>certfcaton|

### Form Fields

|Atrt ibutes|Text Control|Data<br>Type|Mandatory|Data Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Course Title|Text<br>Label<br>(H1)|String|Yes|Course name|Course<br>Metadata|Course ID|
|Course<br>Banner<br>Image|Image|JPG<br>PNG|Yes|Banner|Course<br>Metadata|Course ID|
|Course Video or<br>Image|Video/Image|MP4<br>JPG<br>PNG|No|Video<br>Image|Course<br>Metadata|Course ID|
|Instructor Name|Text Label|String|Yes|Full name|Instructor<br>Profle|Instructor ID|
|Instructor Title|Text Label|String|No|e.g.<br>“Senior<br>Data Analyst”|Instructor<br>Profle|Optonal|
|Course Descripton|Text<br>Paragraph|String|Yes|Max 4 lines|Course<br>Metadata|Course ID|
|Last Updated Date|Date|Date|Yes|MM/DD/YYYY|Course<br>versioning /<br>update|If<br>no<br>updated<br>date,<br>then<br>created date<br>will<br>be<br>shown<br>as<br>updated<br>date.|
|Category|Text Label|String|Yes|Technology,<br>Leadership,<br>etc.|Course<br>Taxonomy|Category<br>confgured|
|Tags|Tag List|String|Yes|AI,<br>Compliance,<br>etc.|Course<br>Taxonomy|Tags<br>confgured|
|Level|Badge|Enum|Yes|Basic<br>/ <br>Intermediate<br>/ Advanced|Course<br>Metadata|Course ID|
|Learning Pathway|Badge/Pill|Checkbox|If checked|Learning Path|Course<br>Metadata|Course ID|
|No. of Lessons|Text Label|String|Yes|10 lessons|Course<br>Metadata|Course ID|
|Ratng|Label|String|No|4.0<br>(43,990<br>reviews)|Course<br>Review<br>aggregaton|Course ID|
|Award|Text Label|String|Yes|Certfcaton<br>No<br>Certfcaton|Course<br>Metadata|Course ID|
|Course Duraton|Text Label|String|Yes|e.g. “2h 30m”|Course<br>Metadata|Duraton|
|No. of Learners that<br>have<br>been<br>assigned/enrolled|Text Label|String|Yes|35 Learners|Course<br>Enrolment<br>Data|Course ID|
|Assigned/Enrolled<br>Badge|Badge|Enum|Conditonal|Assigned<br>/ <br>Enrolled|LMS<br>Backend|Assignment<br>state|
|Atrt ibutes|Text Control|Data<br>Type|Mandatory|Data Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Course<br>Materials<br>Icons|Text Label|JPG/PNG|Yes|Audio<br>Video<br>Text based|Course<br>Metadata|Course ID|
|Suitable Archetypes|Icons|JPG/PNG|Yes|The<br>12<br>Archetypes|AI Engine|Content<br>Analysis,<br>Tags<br>& <br>Category|

### Buttons, Links & Icons

|Butot n / Link /<br>Icon Label|Control Type|OnClick Event|Validation|Visible|Enabled|Navigate To|Dependencies|
|---|---|---|---|---|---|---|---|
|**Enrol**|Buton<br>(Primary CTA)|Enrol the learner into<br>course|Learner should not be<br>assigned or already<br>enrolled|Conditonal|Enabled if Learner has<br>not been assigned|You’re Enrolled<br>pop-up|Course not enrolled<br>or assigned|
|**Start Course**|Buton<br>(Secondary<br>CTA)|Start frst lesson|Learner<br>must<br>be<br>enrolled and not yet<br>progressed|Conditonal|Enabled|Course<br>Player<br>(Lesson 1)|Enrolment<br>completed|
|**Contnue**|Buton<br>(Tertary CTA)|Resume last accessed<br>lesson|Course must be in<br>progress|Conditonal|Enabled|Course<br>Player<br>(Last lesson)|Progress exists|
|**View Certfcate**|Buton<br>(Final<br>CTA)|Open<br>certfcate<br>viewer|Course completed and<br>certfcate exists|Conditonal|Enabled|Certfcate<br>Viewer<br>/ <br>Download|Certfcaton<br>enabled|
|**Completed**|Label|-|Course<br>completed<br>certfcate does not<br>apply|Conditonal|Enabled<br>if<br>course<br>completed<br>and<br>certfcate does not exist|-|Certfcaton<br>disabled|
|**Learning**<br>**Path**<br>**Label**(roadmap)|Badge / Pill<br>(Clickable)|Scroll to learning path<br>overview|Path exists|Conditonal|Enabled|Learning<br>Path<br>Overview Page|Course–Path<br>mapping|
|**Instructor Name**|Text Link|Scroll to the Instructor<br>secton|Instructor exists|Yes|Enabled|Scroll<br>to<br>the<br>Instructor<br>secton|Instructor ID|
|**Instructor Image**|Image|Scroll to the Instructor<br>secton|Instructor exists|Conditonal|Enabled|Scroll<br>to<br>the<br>Instructor<br>secton|Instructor ID|
|**Category**|Label<br>(Clickable)|Open in new tab &<br>flter<br>courses<br>by<br>category|Category exists|Conditonal|Enabled|Coure<br>Listng<br>page (Filtered)|Category<br>confguraton|
|**Tag**|Tag (Clickable)|Open in new tab &<br>flter courses by tag|Tag exists|Conditonal|Enabled|Course<br>Listng<br>page (Filtered)|Tag confguraton|
|Butot n / Link /<br>Icon Label|Control Type|OnClick Event|Validation|Visible|Enabled|Navigate To|Dependencies|
|---|---|---|---|---|---|---|---|
|**Play Intro**|Buton|Plays<br>introducton<br>video|Video exists|Conditonal|Enabled if video is added<br>or exists|Video play|Course ID|

## 4. Course Info
This section will provide all the additional course information, including learning outcomes, skills gained, and the roles for which this course is useful.

### Business Rules:

- Skills and Useful for roles like shall be clickable tags, which will be used for Course
filtering in the future.

- Max character length for what you’ll learn and by the end should be 160 characters.

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data<br>Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|What You’ll Learn|Bullet List|String<br>Array|Yes||Course<br>Metadata|Course ID|
|By the end of the<br>course, you’ll be able<br>to:|Bullet List|String<br>Array|Yes||Course<br>Metadata|Course ID|
|Skills you’ll gain|Tags|String|Yes|E.g.<br>“AI<br>Literacy”|Course<br>Metadata|Course ID|
|Useful for roles like|Tags|String|Yes|E.g. “CEOs”|Course<br>Metadata|Course ID|

## 5. Course Structure & Content Preview
This section will have the full structure and content of the course.

### Business Rules:

- Each course shall have modules. Each module may have one or more lessons. Course
-> Module -> Lesson

- All modules and lessons shall be locked. The learner cannot see any content or go to
that page.

### Form Fields

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|No.<br>of<br>Modules|Text Label|String|Yes|e.g.<br>“10<br>modules”|Course<br>Structure|Course ID|
|No. of Lessons|Text Label|String|Yes|e.g. “40 lessons”|Course<br>Structure|Course ID|
|Course<br>Duraton|Text Label|String|Yes|e.g. “2h 30m”|Course<br>Metadata|Duraton|
|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Course<br>Content Panel|Collapsible<br>Sidebar|Object|Yes|Expanded<br>/ <br>Collapsed|System-<br>defned|User acton|
|Module List|Accordion|Object|Yes|Module ttles|Course<br>structure|Course ID|
|Module Item|Text Label|String|Yes|e.g.<br>“Introducton to<br>AI”|Course<br>structure|Course ID|
|Module<br>Descripton|Text Label|String|Yes||Module<br>metadata|Course ID|
|No of Lessons<br>(under<br>each<br>module)|Text Label|String|Yes|e.g. 2 Lessons|Module<br>metadata<br>(aggregated)|Course ID|
|Module<br>Duraton|Text Label|String|Yes|e.g. “9 mins”|Module<br>metadata<br>(aggregated)|Course ID|
|Lesson Item|List Item|Object|Yes|e.g.<br>“What<br>is<br>Artfcial<br>Intelligence?"|Course<br>structure|Course ID|
|Lesson<br>Duraton|Text Label|String|Yes|e.g. “5 mins”|Lesson<br>metadata|Course ID|
|Lesson<br>Completon<br>Icon|Status Icon|Enum|Yes|Completed / In<br>Progress|LMS Backend|Lesson state|
|Locked<br>Indicator|Hidden icon|Boolean|Yes|Locked|System-<br>defned|Sequencing<br>rules|

### Button, Links & Icons

|Butot n / Link /<br>Icon Label|OnClick<br>Event|Validation|Visible|Enabled|Navigate To|Dependencies|
|---|---|---|---|---|---|---|
|Arrow Icon|Expand/Close|Lesson must<br>exist|Yes|Enabled. Closed<br>by default|Expand/Close||

## 7. Instructor

### Business Rules for Instructor:

- Every published course must have at least one instructor assigned or the ownership
mode should be an organisation-based course.

- If more than one instructor is assigned, then the instructor names should show with a
view more info link.

- Instructor details must respect org privacy settings

### Form Fields

### Instructor Container only

|Atrt ibutes|Text Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Instructor<br>Secton<br>Container|Container|Object|Yes|—|System-<br>generated|Course<br>Summary<br>loaded|
|Instructor<br>Name|Text Label (H3)|String|Yes|Full name|Instructor<br>Profle|Instructor ID|
|Instructor<br>Profle Image|Image|JPG<br>/ <br>PNG|No|Profle photo|Instructor<br>Profle|Instructor ID|
|Instructor Title|Text Label|String|No|e.g.<br>“Senior<br>Data Analyst”|Instructor<br>Profle|Optonal|
|Instructor<br>Bio<br>(Short)|Text Label (2–<br>3 lines max)|String|Yes|Max 3 lines|Instructor<br>Profle|Optonal|

### Button, Links & Icons

|Butot n / Link / Icon<br>Label|OnClick Event|Validation|Visible|Enabled|Navigate To|Dependencies|
|---|---|---|---|---|---|---|
|Instructor<br>Profle<br>Image (Clickable)|Open<br>full<br>instructor<br>profle|Instructor<br>exists|Yes|Enabled|Instructor<br>Profle Page|Instructor ID|
|Instructor<br>Name<br>(Link)|Open<br>full<br>instructor<br>profle|Instructor<br>exists|Yes|Enabled|Instructor<br>Profle Page|Instructor ID|

## 6. Assessment
This section will display all vital assessment information, such as assessment type, count, grading method, pass criteria, and attempts allowed, to clearly communicate evaluation expectations and outcomes.

### Form Fields

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Assessment<br>Types|Text<br>Label<br>/ <br>List|String|Yes|Quiz,<br>Assignment,<br>Refecton|Course<br>Confguraton|Course ID|
|Total<br>Assessments<br>Count|Numeric<br>Label|Integer|Yes|≥ 0|LMS Backend|Course ID|
|Grading|Text|String|Yes|Auto-graded|Course|Assessment|
|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Method|Label|(Enum)||Instructor-<br>reviewed<br>Mixed|Confguraton|setup|
|Pass Criteria|Text<br>Label|String|Yes|e.g. “70% overall<br>score required”|Course<br>Rules<br>Engine|Certfcaton<br>enabled|
|Atempts<br>Allowed|Text<br>Label|String|Yes|e.g. “2 atempts<br>per assessment”|Course<br>Rules<br>Engine|Assessment<br>retry rules|
|Mandatory<br>Indicator|Badge<br>/ <br>Label|Boolean|Yes|Yes / No|Course<br>Confguraton|Assessment<br>required|

### Example:

- Type: Quiz, Assignment

- Total Assessments: 4

- Grading: Auto-graded + Instructor review

- Passing Requirement: 70% overall

- Attempts Allowed: 2 per assessment

- Mandatory: Yes

## 7. Certification
This section must show all certification information, such as certificate availability, certificate type, issued by and validity/expiry.

### Business Rules:

- Certification information is shown **only if certification is enabled** for the course.

### Form Fields

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Certfcate<br>Availability|Text<br>Label|Boolean|Yes|Yes / No|Course<br>Confguraton|Certfcaton<br>enabled|
|Issued By|Text<br>Label|String|Conditonal|Ziksa<br>/ <br>Organisaton<br>Name|System-<br>defned|Certfcate<br>availability|
|Certfcate<br>Validity|Text<br>Label|String|No|e.g. “Valid for 12<br>months” / “No<br>expiry”|Course<br>Rules<br>Engine|Expiry rules|
|Certfcate<br>Downloadable|Badge /<br>Label|Boolean|No|Yes / No|Course<br>Confguraton|Certfcate<br>generated|

### Example

- Certificate: Yes

- Issued By: Ziksa

- Validity: 12 months

- Downloadable: Yes

## 8. Recommendations
The Course Summary page shall display contextual recommendations that support enrollment decisions and learning continuity. Recommendations on this page shall be limited, course aware, and focused on learning paths, logical next courses, and high-level learner relevance. Full personalised recommendations are presented on the Learner Dashboard. Recommendation course details UI, and form fields should be as shown and displayed as on the Dashboard.

### Example:

- If the course is AI Fundamentals, then two recommendations should be similar to that.

- The other courses can be based on the Learner’s future-focused skills (onboarding step
3).

## 9. Learning Pathways (roadmap)
A learning pathway is not a course property in isolation. It is a relationship to a broader skill, role or designation, such as AI Literacy Path, Leadership for First-Time Managers, etc.

### Business Rules

- A course can belong to multiple learning paths.

- If a course belongs to just one learning path, then this section should be enabled.

- If a course belongs to more than one learning path, show up to 2 path labels.

- Add +more if applicable.

- Each label is clickable.

- Learning Path labels:

- Must never override archetype recommendations

- Must never force enrolment

- Learning Paths **do not affect certification rules.** Certificates remain course-level unless
explicitly defined.

- If a learner is already enrolled in a path, show path progress indicator, such as _“You’ve_
_completed 2 of 6 courses.”_

### Form Fields

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Learning Path<br>Container|Container|Object|Conditonal|Visible<br>if<br>path<br>exists|LMS Backend|Course ID|
|Learning Path<br>Label|Badge / Pill|String|Yes|Path name|Learning<br>Path Module|Course–Path<br>mapping|
|Path<br>Descripton<br>Tooltp|Tooltp|String|No|Short<br>path<br>summary|Learning<br>Path<br>Metadata|Path ID|
|Progress|Progress<br>Indicator|String|No|“You’ve<br>completed 2 out<br>of 6 modules”|LMS Backend|Learner<br>enrolled<br>in<br>path|
|Course Card details apply here as well|Course Card details apply here as well|Course Card details apply here as well|Course Card details apply here as well|Course Card details apply here as well|Course Card details apply here as well|Course Card details apply here as well|

### Buttons, Links & Icons

|Butot n / Link /<br>Icon Label|OnClick Event|Validation|Visible|Enabled|Navigate To|Dependencies|
|---|---|---|---|---|---|---|
|Learning Path<br>Label|Open<br>path<br>overview|Path exists|Yes|Enabled|Learning<br>Path<br>Overview Page|Path ID|
|Info (i) Icon|Show<br>path<br>descripton|None|Conditonal|Enabled|Tooltp|Path<br>metadata|

## 10. Reviews
The Reviews section displays feedback from learners who have engaged with the course. It serves to:

- Build trust and credibility for new learners

- Provide qualitative insights into course value

- Allow enrolled learners to share feedback once meaningful engagement has begun

### Business Rules:

- A learner may submit **one review per course** . And a learner may add one review per
module.

- Add Review box will be enabled if the Learner has not added a review and disabled
once the learner has added a review.

- Once the Learner adds a review, it must be shown at the top of the review list with a
title “My Review”. This review must have an edit and delete button.

- A learner can edit their review as many times as they want, but they can only add one
review per course.

- Review submission is allowed only when the course status = In Progress.

- Reviews are read-only for

- Not enrolled learners

- Enrolled but not started learners

- Rating is mandatory for submission.

- Review text is optional but limited to 500 characters.

- Reviews appear publicly once submitted.

- Average rating updates in real time after submission.

- Learner must be able to delete a review.

### Display behaviour by learner state

|Learner State|Review Visibility|Review Submission|
|---|---|---|
|Not Enrolled|Read-only|Not allowed|
|Enrolled (Not Started)|Read-only|Not allowed|
|In Progress|Add Review enabled|Allowed (once)|
|Completed|Add Review enabled|Allowed edit (review needs to be added<br>to be able to edit)|

### Form Fields

### Review Summary (aggregate)

|Atrt ibutes|Text Control|Data Type|Mandatory|Data Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Reviews<br>Secton Title|Text<br>Label<br>(H3)|String|Yes|“Learner<br>Reviews”|System-<br>defned|None|
|Total Reviews<br>Count|Numeric Label|Integer|Yes|≥ 0|LMS<br>Backend|Course ID|
|Average Ratng|Ratng Display<br>(Stars)|Decimal<br>(1–5)|Yes|0.0–5.0|LMS<br>Backend|Course ID|
|Ratng|Progress|Object|No|% per star|LMS|Reviews exist|
|Atrt ibutes|Text Control|Data Type|Mandatory|Data Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Breakdown|Indicator|||ratng|Backend||

### Review List (Read-only)

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Review<br>List<br>Container|List<br>/ <br>Stack|Object|Yes|View more list|LMS<br>Backend|Course ID|
|Ratng Value|Ratng<br>Display|Integer<br>(1–5)|Yes|1–5|LMS<br>Backend|Review exists|
|Review<br>Comment|Text Label|String|Conditonal|Max 500 chars|LMS<br>Backend|Comment<br>provided|
|Reviewer<br>Name|Text Label|String|Yes|Learner<br>name<br>/ <br>Anonymous|LMS<br>Backend|Privacy setng|
|Review Date|Text Label|Date|Yes|DD/MM/YYYY|LMS<br>Backend|Review<br>tmestamp|

### Add Review (Conditional – In Progress Only)

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Add Review|Text Label|String|Conditonal|“Share<br>your<br>learnings<br>and<br>experience”|System-<br>defned|Course status|
|Ratng Input|Star Ratng<br>Input|Integer<br>(1–5)|Yes|1–5|Learner<br>Input|In Progress|
|Review<br>Text<br>Input|Text Area|String|No|Max 500 chars|Learner<br>Input|In Progress|
|Anonymous<br>Toggle|Checkbox|Boolean|No|On / Of|Learner<br>Input|Privacy policy|
|Review<br>Submission<br>State|Hidden<br>Field|Boolean|Yes|True / False|System-<br>generated|One<br>review<br>only|

### Buttons, Links & Icons

|Butot n /<br>Link /<br>Icon<br>Label|Control<br>Type|OnClick<br>Event|Validation|Visible|Enabled|Navigate To|Dependencies|
|---|---|---|---|---|---|---|---|
|Add<br>Review|Buton|Open<br>review<br>form|Course<br>status must<br>be<br>In<br>Progress|Conditonal|Enabled<br>when<br>allowed|Inline form|Course status|
|Butot n /<br>Link /<br>Icon<br>Label|Control<br>Type|OnClick<br>Event|Validation|Visible|Enabled|Navigate To|Dependencies|
|---|---|---|---|---|---|---|---|
|Submit<br>Review|Primary<br>Buton|Save<br>review|Ratng<br>required<br>(1–5)|Conditonal|Enabled<br>if valid|Same page|One-review<br>rule|
|Cancel<br>Review|Secondary<br>Buton|Close<br>the<br>review<br>form|None|Conditonal|Enabled|Same page|Review<br>form<br>open|
|Edit<br>Review|Buton|Edit<br>existng<br>review|Editable<br>window<br>allowed|Conditonal|Enabled|Same page|Policy|
|View<br>More|Buton|Load<br>more<br>reviews|Reviews ><br>page limit|Conditonal|Enabled|Same<br>secton|Paginaton|
|Delete<br>Review|Buton|Delete<br>review|Review<br>must exist|Yes|Enabled|Confrmato<br>n pop-up|Review must<br>exist|

#### 6.10.2. Course Player Page

## 1. Overview
The Course Player page is where learners consume course content, track lesson/module progress, and transition into assessments. It supports video-based and text-based lessons, guided navigation, and automatic progress tracking.

### Lesson Content Types

|Lesson Type|Description|Icon to be shown|
|---|---|---|
|Video Lesson|Video-based instructon with optonal transcript|Video|
|Audio Lesson|Audio-based instructon with optonal transcript|Audio|
|Text Lesson|Long-form writen content with headings, images,<br>diagrams, or illustratons. Can ad videos + audio inside<br>the editor|Text|

### Business Rules:

- Learner can access the Course Player only if: Course status = Assigned / Enrolled / In
Progress.

- Introduction or text added on top of or at the start of the video is optional.

- Progress is auto-saved continuously.

- A lesson is marked as completed when any of the following conditions are met:

- Only one lesson is active at a time.

- Navigation follows course sequencing rules.

- Images must scale responsively.

- Images may appear:

- Between text blocks

- After section headings

- As visual reinforcement (not decoration)

- Images must not block scrolling.

- Content must read top-to-bottom linearly.

- Clicking the transcript timestamp or text seeks video.

- Course structure sidebar must be collapsible for the Learner to view the course
modules and lessons.

### Progress Persistence Rules

- Progress must auto-save every

- 15 seconds (for video – main player)

- Scroll event (text)

- Progress resumes from the last checkpoint. The video should be played from the last
point (up for discussion).

- Learners can leave and return without loss.

- In case of error handling:

|Scenario|Behaviour|
|---|---|
|Network drop|Auto-save last known progress|
|Lesson reload|Resume from last checkpoint|
|Expired course|Disable content and navigaton|

### Lesson Completion

- A lesson is marked Completed when any of the following conditions are met:

|Lesson Type|Completion Rule|
|---|---|
|Video|≥ 90% watched (main player only)|
|Audio|≥ 90% (main player only)|
|Text|Scroll reaches ≥ 90% of the content, or the learner spends a minimum reading<br>tme of 1 min.|

- System shall:

- display a tick mark as a completion indicator

- enable Next Lesson button

### Module Completion
A module is marked Completed when:

|Type|Completion Rule|
|---|---|
|Lessons|All lessons in the module are completed.|
|Assessment|All mandatory assessments (if any) are submited and graded.|

### Course Completion
A course is marked Completed when:

|Type|Completion Rule|
|---|---|
|Modules|All modules are completed.|
|Assessments|All mandatory assessments (if any) have been passed.|

### Page Navigation (Primary Learning Actions)

|Butot n /<br>Icon Label|OnClick<br>Event|Validation|Visible|Enabled vs<br>Disabled|Navigate To|Dependencies|
|---|---|---|---|---|---|---|
|Start|Start lesson<br>playback|Lesson<br>exists|Conditonal<br>(if<br>not<br>started)|Enabled|Starts video|Lesson<br>not<br>started|
|Next Lesson|Navigate to<br>next lesson|Completon<br>rules met|Yes|Enabled only<br>afer<br>lesson<br>completon|Load<br>next<br>lesson|Lesson<br>completed|
|Previous<br>Lesson|Navigate to<br>previous<br>lesson|None|Yes|Always<br>enabled|Load<br>previous<br>lesson|Lesson index ><br>1|
|Start<br>Assessment|Launch<br>assessment|Lesson(s)<br>completed|Conditonal|Enabled<br>if<br>assessment<br>unlocked|Assessment<br>Page|Assessment<br>available|
|Resume<br>Assessment|Resume<br>assessment|Atempt<br>exists|Conditonal|Enabled|Assessment<br>Page|Assessment in<br>progress|

## 2. Course Header Section
This section contains all the course information.

### Form Fields

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Breadcrumb [Course<br>Name<br>-><br>Module<br>Name]|Text<br>Label|String|Yes|Course name<br>& <br>Module<br>Name|Course<br>metadata|Course ID|
|Course<br>Progress<br>Indicator|Progress<br>Bar|Integer<br>(%)|Yes|0-100|LMS<br>backend|User<br>ID<br>+ <br>Course ID|

## 3. Lesson Context Section
This section contains lesson information.

### Form Fields

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Lesson Title|Text Label<br>(H1)|String|Yes|Lesson name|Course<br>structure|Lesson ID|
|Lesson No.|Text Label|String|Yes|e.g. “Lesson 1 of 5”|LMS<br>Backend|Module<br>progress|
|Lesson<br>Duraton|Text Label|String|Yes|e.g. “5 mins”|Lesson<br>metadata|Lesson ID|
|Lesson<br>Status|Status<br>Badge|Enum|Yes|In Progress / Lesson<br>Completed|LMS<br>Backend|Lesson state|

### Buttons, Links & Icons

|Butot n /<br>Icon Label|Control<br>Type|OnClick<br>Event|Validation|Visible|Enabled vs<br>Disabled|Navigate To /<br>Behaviour|Dependencies|
|---|---|---|---|---|---|---|---|
|Bookmark<br>Lesson|Icon<br>Buton|Save<br>lesson|None|Yes|Enabled|Bookmark<br>saved|User logged in|

## 4. Content Container
This section contains all the lesson content based on the lesson types.

### Form Fields

### Video Content Container

|Atrt ibutes|Text Control|Data<br>Type|Mandatory|Data<br>Values|Data<br>Source|Data Dependency|
|---|---|---|---|---|---|---|
|Lesson<br>Content<br>Container|Content Panel|Object|Yes|Video /<br>Text|Lesson<br>confg|Lesson type|
|Video Player|Media Player|Object|Conditonal if<br>enabled|MP4<br>/ <br>Stream|CDN|Lesson type = Video|
|Atrt ibutes|Text Control|Data<br>Type|Mandatory|Data<br>Values|Data<br>Source|Data Dependency|
|---|---|---|---|---|---|---|
|Text<br>Content<br>Viewer|Scrollable<br>Panel on top<br>of the video|Object|Conditonal||CMS|Lesson type = Video<br>but text enabled on<br>top of the video|
|Start Buton (only<br>for the video if text<br>is enabled on top of<br>the video)|Buton|Acton|Conditonal|“Start”|System-<br>defned|Lesson not started|

### Text Content Container (Not limited)

|Atrt ibutes|Text Control|Data<br>Type|Mandatory|Data Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Text<br>Content<br>Container|Scrollable<br>Content<br>Panel for content on<br>top of a video|Object|Yes|HTML<br>/ <br>Markdown|CMS|Lesson type =<br>Video|
|Lesson<br>Introducton|Text Block|String|Yes|Rich text|CMS|Lesson ID|
|Secton<br>Heading|Text Label (H3/H4)|String|No|Rich text|CMS|Lesson<br>structure|
|Paragraph<br>Content|Text Block|String|Yes|Rich text|CMS|Lesson<br>structure|
|Inline<br>Emphasis|Text Styling|String|No|Bold / Italic /<br>Highlight|CMS|Content<br>authoring|
|Bullet<br>/ <br>Numbered<br>Lists|List|Object|No|Ordered<br>/ <br>Unordered|CMS|Content<br>authoring|

Other word-related features as necessary.

### Image Block

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Image<br>Container|Image<br>Block|Object|Conditonal|JPG / PNG / SVG|CMS / CDN|Image present|
|Image Source|Image|File|Yes|Image fle|CDN|Image ID|
|Image Capton|Text Label|String|No|Capton text|CMS|Image metadata|
|Image Alt Text|Hidden<br>Text|String|No|Accessibility<br>text|CMS|Accessibility|
|Image Positon|Enum|String|No|Inline<br>/ <br>Full-<br>width|CMS|Content layout|

Other word-related features as necessary.

## 5. Instructor Interaction
The Learner can ask a question to the Instructor. However, this Q&A is not a live one unless AI Instructor is being used (roadmap).

### Form Fields

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data Dependency|
|---|---|---|---|---|---|---|
|Instructor<br>Card|Profle<br>Card|Object|Yes|Name, role/ttle|Instructor<br>profle|Course ID|
|Instructor Bio|Text|String|Yes|Bio|Instructor<br>profle|Instructor ID|
|Ask Queston<br>Buton|Buton|Acton|Yes|“Ask Queston”|System-<br>defned|Q&A enabled|
|Queston Text<br>Field|Text<br>Field|String|No|Ask a queston|User-<br>defned|Saved to Course ID +<br>Lesson ID|
|Send buton|Buton|Acton|Yes||System-<br>defned|Queston feld has<br>text|
|Queston<br>label|Text<br>Label|String|Yes|Should<br>show<br>the<br>sent<br>queston|System-<br>defned|Queston must be<br>sent|
|Learner<br>Profle Image|Image|Image|Yes|System-defned|User-<br>defned<br>image|Learner ID|
|Learner Name<br>(Me)|Label|String|Yes||User-<br>defned|Instructor ID|
|Answer label|Text<br>Label|String|Yes|Should<br>show<br>the answer|System-<br>defned|Queston must be<br>sent to receive a<br>reply|
|Instructor<br>Profle Image|Image|Image|Yes||User-<br>defned<br>image|Instructor ID|
|Instructor<br>Name|Label|String|Yes||User-<br>defned|Instructor ID|
|Reply|Icon|Acton|Yes||System-<br>defned|Instructor must have<br>answered|

### Buttons, Links & Icons

|Butot n /<br>Icon<br>Label|Control<br>Type|OnClick<br>Event|Validation|Visible|Enabled<br>vs<br>Disabled|Navigate To<br>/ Behaviour|Dependencies|
|---|---|---|---|---|---|---|---|
|Ask<br>Queston|Buton|Open<br>queston<br>modal|Learner<br>enrolled|Conditonal|Enabled|Q&A modal|Course<br>Q&A<br>enabled|
|Send|Buton|Send<br>queston<br>to<br>Instructor|Text<br>feld<br>should not<br>be null|Yes|Enabled<br>when<br>there<br>is<br>text|Same page<br>with<br>the<br>queston<br>loaded<br>below|Text<br>feld<br>should not be<br>null|

## 6. Notes
The Course Player right-side panel shall contain two tabs:

- **Notes**

- **Transcript**
The Notes tab allows learners to create personal notes:

- Linked to a **video timestamp**

- Without a timestamp
Notes support editing, deletion, and timestamp adjustment.

### Business Rules

- Notes tab will always remain available.

- Notes are **private to the learner.**

- Notes are **scoped to Course + Lesson** (mandatory).

- Each note should have in-line editing.

- Timestamp capture is available only when

- Lesson type = Video

- Video player is loaded and playable

- Timestamp format is **mm:ss** (or hh:mm:ss if duration > 60 mins).

- Timestamp validation:

- Cannot exceed video duration

- Cannot be negative

- Notes without timestamps must store timestamp as NULL.

- Notes auto-save after 5 seconds of inactivity

- Max note length is 2000 characters.

- If the video is not available (network issues), timestamp capture is disabled but note
writing remains available.

### Timestamp Capturing (Video Lessons only)

- Learner can add a timestamped note by:

- Clicking the **video progress bar** OR

- Selecting “Add note at current time”

- When triggered, system shall:

- Capture the current playback time (mm:ss)

- Open the Notes tab (if not already open)

- Pre-fill the timestamp field in “Add Note” UI

### Timestamp Editing

- The timestamp associated with a note shall be editable.

- Editable options:

- Manual edit (mm:ss)

- “Use current time” shortcut

### Notes without timestamp

- Learners can create notes without timestamp.

- Such notes are marked as “General note” (no time value stored).

- Notes are always editable.

### Notes Viewing & Navigation

- Notes list shows notes in the order it was added.

- Clicking a timestamp in a note shall seek the video to that time and play/pause based
on the current playback state.

### Panel Tabs & Container

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Panel Tabs|Tabs|Object|Yes|Notes/Transcript|System-<br>defned|Course player<br>loaded|
|Notes Tab Label|Text<br>Label|String|Yes|“Notes”|System-<br>defned|None|
|Transcript Tab Label|Text<br>Label|String|Conditonal|“Transcript”|System-<br>defned|Lesson type =<br>Video|
|Notes/Transcript Tab<br>Container|Panel|Object|Yes|Scrollable|System-<br>defned|Notes enabled|

### Add Note

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Add<br>Note<br>Heading|Text Label|String|No|“Add<br>a <br>note”|System-defned|Notes<br>tab<br>open|
|Note Text|Text Area|String|Yes|Free text|Learner input|None|
|Timestamp<br>Field|Input (tme)|String|No|mm:ss<br>/ <br>hh:mm:ss|System-<br>generated<br>/ <br>learner input|Video lesson<br>only|
|Timestamp<br>Editable Toggle|Icon/Buton|Boolean|Conditonal|Enabled|System-defned|Timestamp<br>present|
|Created<br>Date/Time|Hidden<br>Field|DateTime|Yes|ISO<br>datetme|System-<br>generated|On save|
|Last<br>Updated<br>Date/Time|Hidden<br>Field|DateTime|Yes|ISO<br>datetme|System-<br>generated|On edit|

### Notes List (Display)

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data<br>Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Notes<br>List<br>Container|List|Object|Yes|0..N|Notes<br>service|User ID + Lesson<br>ID|
|Note Item|Card/List<br>Row|Object|Yes|Note object|Notes<br>service|Note ID|
|Note Timestamp<br>Label|Link/Text|String|Conditonal|“03:12”<br>or<br>“General”|Notes<br>service|Timestamp<br>exists|
|Full Note Text|Text|String|Yes|Full content|Notes<br>service|Expand acton|

### Buttons, Links & Icons

|Butot n /<br>Link / Icon<br>Label|Control<br>Type|OnClick<br>Event|Validation|Visible|Enabled|Navigate<br>To|Dependencies|
|---|---|---|---|---|---|---|---|
|Notes Tab|Tab|Switch<br>to<br>Notes view|None|Yes|Enabled|Same<br>panel|Notes enabled|
|Transcript<br>Tab|Tab|Switch<br>to<br>Transcript<br>view|None|Conditonal|Enabled|Same<br>panel|Lesson type =<br>Video|
|Add Note|Buton|Opens<br>add<br>note form|None|Yes|Enabled|Notes tab|None|
|Add Note at<br>Timestamp|Context<br>Acton|Creates note<br>with clicked<br>tmestamp|Video<br>loaded|Conditonal|Enabled|Opens<br>Notes tab<br>+ prefll|Video lesson|
|Timestamp<br>Link|Link|Seek<br>video<br>to<br>tmestamp|Timestamp<br>valid|Conditonal|Enabled|Video<br>player<br>seek|Video lesson|
|Delete Note<br>(Trash)|Icon|Delete note|Confrm<br>modal|Yes|Enabled|Remove<br>from list|Note exists|
|Remove<br>Timestamp|Icon (X)|Clears<br>tmestamp|None|Conditonal|Enabled|Same<br>view|Timestamp<br>exists|

## 7. Transcript Panel (Video Lessons Only)
The Course Player right-side panel shall contain two tabs:

- **Notes**

- **Transcript**
The Transcript tab will only show if a video is enabled. This section displays time-synced transcript text for video lessons and enables learners to navigate content using timestamps.

### Panel Behaviour

|Scenario|Behaviour|
|---|---|
|Video lesson|Transcript shown|
|Text-only lesson|Transcript panel hidden|
|Text + Image lesson|Transcript panel hidden|
|Mixed lesson|Transcript shown only if video exists|

### Business Rules

- Transcript is available only for **video lessons** . The transcript also must be available or
the transcript feature must be enabled.

- Transcript may be generated by:

- Instructor upload (manual transcript)

- AI speech-to-text engine (auto transcript) (roadmap)

- Transcript shall display:

- Timestamp (mm:ss or hh:mm:ss if more than one hour)

- Transcript line text

- Transcript is read-only.

- Transcript timestamps must be within video duration.

### Video Sync Behaviour

- When the video plays, the transcript shall:

- Highlight the currently spoken line (if time-coded transcript exists)

- Auto-scroll the transcript container to keep the active line visible (configurable;
default ON)

### Transcript Timestamp Click

- Clicking a transcript timestamp shall:

- Seek the video to the selected timestamp

- Default behaviour: **seek + pause**

### Transcript States

- While transcript loads, show “Loading transcript…”

- If the transcript is not available, show a friendly message: “Transcript is not available
for this lesson.”

|State|Condition|UI Display|Allowed Actions|
|---|---|---|---|
|Loading|Transcript fetch in progress|“Loading transcript…”|Switch tabs, play<br>video|
|Available (Synced)|Transcript<br>exists<br>with<br>tmestamps|Lines + highlight + clickable<br>tmestamps|Seek,<br>search<br>(if<br>enabled)|
|Available<br>(Unsynced)|Transcript<br>exists<br>without<br>tmestamps|Plain transcript text|Scroll only, no seek|
|Not Available|Transcript missing or disabled|“Transcript<br>not<br>available”<br>message|Notes tab only|

### Form Fields

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Transcript<br>Container|Scrollable<br>Panel|Object|Conditonal|Transcript<br>lines<br>list|Transcript<br>service|Transcript<br>enabled|
|Transcript<br>Status|Status<br>Label|Enum|Yes|Loading<br>/ <br>Available / Not<br>Available|System-<br>generated|Transcript<br>fetch|
|Transcript<br>Line Item|List Row|Object|Conditonal|Timestamp + text|Transcript<br>service|Transcript data|
|Transcript<br>Timestamp|Link/Text|String|Conditonal|mm:ss<br>/ <br>hh:mm:ss|Transcript<br>service|Time-coded<br>transcript|
|Transcript<br>Line Text|Text Label|String|Conditonal|Spoken content|Transcript<br>service|Transcript data|
|Actve<br>Line<br>Highlight|Highlight<br>State|Boolean|No|True/False|System-<br>generated|Video playhead<br>tme|
|Auto-Scroll<br>Enabled|Hidden<br>Field|Boolean|Yes|True/False|System-<br>defned|Feature fag|

### Buttons, Links & Icons

|Butot n /<br>Link / Icon<br>Label|Control<br>Type|OnClick<br>Event|Validation|Visible|Enabled|Navigate<br>To /<br>Behaviour|Dependencies|
|---|---|---|---|---|---|---|---|
|Transcript<br>Tab|Tab|Open<br>transcript<br>view|None|Conditonal|Enabled|Shows<br>transcript<br>panel|Lesson type =<br>Video|
|Transcript<br>Timestamp|Link|Seek video<br>to<br>tmestamp|Timestamp<br>valid|Conditonal|Enabled|Seek video<br>(default<br>pause)|Video loaded|

## 8. Course Structure Sidebar (Modules & Lessons)
This section contains the course hierarchy along with the module and lesson details.

### Form Fields

|Atrt ibutes|Text Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Course Content<br>Panel|Collapsible<br>Sidebar|Object|Yes|Expanded<br>/ <br>Collapsed|System-<br>defned|User acton|
|Module List|Accordion|Object|Yes|Module ttles|Course<br>structure|Course ID|
|Lesson Item|List Item|Object|Yes|Lesson name|Course<br>structure|Module ID|
|---|---|---|---|---|---|---|
|Lesson<br>Duraton|Text Label|String|Yes|e.g. “5 mins”|Lesson<br>metadata|Lesson ID|
|Lesson<br>Completon<br>Icon|Status Icon|Enum|Yes|Completed / In<br>Progress|LMS<br>Backend|Lesson state|
|Locked<br>Indicator|Icon|Boolean|No|Locked|System-<br>defned|Sequencing<br>rules|

### Buttons, Links & Icons

|Butot n / Icon<br>Label|Control<br>Type|OnClick Event|Other Event|Validation|Visible|Enabled vs<br>Disabled|Behaviour|Dependencies|
|---|---|---|---|---|---|---|---|---|
|Course<br>Content Toggle|Chevron<br>icon|Expand<br>/ <br>collapse<br>course outline|Animaton|None|Yes|Enabled|Show/hide<br>lesson list|Course loaded|
|Lesson Item|List Item|Load selected<br>lesson|Highlight actve|Lesson exists|Yes|Enabled|Load lesson in<br>player|Lesson ID|
|Completed<br>Tick|Status<br>Icon|None|Tooltp: “Completed”|N/A|Conditonal|Enabled|Read-only|Lesson completed|
|In<br>Progress<br>Indicator|Status<br>Badge|None|Tooltp: “In progress”|N/A|Conditonal|Enabled|Read-only|Actve lesson|
|Locked<br>Indicator|Icon||Tooltp: “Complete the<br>previous<br>lessons<br>to<br>unlock”|Locked<br>if<br>the<br>previous lesson has<br>not<br>been<br>completed|Conditonal|Enabled<br>if<br>the<br>previous lesson has<br>not<br>been<br>completed|Read-only|Previous lesson|
|Download All<br>materials<br>(course)|Icon|Download full<br>course<br>content|Once<br>downloaded,<br>should<br>show<br>as<br>downloaded<br>with<br>re-<br>download opton||Yes|Enabled|Download<br>course<br>content|If course material<br>can<br>be<br>downloaded|

#### 6.10.3. Assessment Page

## 1. Overview
The Assessment feature evaluates learner understanding and determines module or course completion. Ziksa supports both **auto-graded** and **instructor-reviewed** assessments, with configurable retry rules, completion thresholds, and feedback behaviours. Assessments are categorised as:

- **Module Assessments** (formative)

- **Course Assessments** (summative)
**Note:** Sometimes a course may require the Learner to complete the Course Quiz and the Assignment for the course to be considered as completed. This may differ from each course.

### Assessment Types

|Assessment Type|Auto-Graded|Instructor Review|Used For|
|---|---|---|---|
|Module Quiz|Yes|No|Module completon|
|Course Quiz|Yes|No|Course completon|
|Assignment|No|Yes|Course completon|
|Refecton|No|Yes|Course completon|

### Assessment Configuration Rules (Default)
These are the default assessment configuration rules that can be changed per course, except for the attempt limit and cooldown for module quizzes.

|Atrt ibute|Module Quiz|Course Quiz|Assignment|Reflection|
|---|---|---|---|---|
|Atempt Limit|Unlimited|Max 3_(default but_<br>_confgurable)_|Max 2_(default but_<br>_confgurable)_|Max 2_(default_<br>_but confgurable)_|
|Cooldown|None|21<br>days<br>afer<br>3 <br>failures_(default but_<br>_confgurable)_|21 days afer 2<br>failures_(default but_<br>_confgurable)_|3 <br>days<br>afer<br>failure<br>_(default_<br>_but confgurable)_|
|Passing Score Required|Optonal|Mandatory|Mandatory|Mandatory|
|Queston Display|All in one page|One per page|All in one page, but<br>generally one long<br>queston|All in one page|
|Feedback Timing|Immediate|Post-submit only|Afer review|Afer review|

### Assessment Completion State

|Assessment Type|State|Description|Next Action|
|---|---|---|---|
|Module Quiz<br>|Passed|Accepted if no scoring is<br>enabled<br>Score ≥ passing threshold|Next Module<br>Next Module|
|Module Quiz<br>|Failed|Score < passing threshold|Retake quiz|
|Course Quiz<br>|Passed|Score ≥ passing threshold|Complete<br>course<br>(if<br>no<br>assignment<br>has<br>been<br>assigned)|
|Course Quiz<br>|Failed<br>(Atempt<br>< <br>3)<br>_(confgurable)_|Score < passing threshold<br>|Retake quiz|
|Course Quiz<br>|Failed<br>(Atempt<br>= <br>3)<br>_(confgurable)_|Cooldown enforced.<br>|(confgurable) Wait 21 days|
|Assignment|Draf|Saved submission|Submit Assignment|
|Assignment|Submited (logged as an<br>event)|Awaitng review|-|
|Assignment|Pending Review|Awaitng review|-|
|Assignment|Pass|Instructor reviewed as<br>passed|Complete course|
|Assignment|Failed<br>(Atempt<br>< <br>2)<br>_(confgurable)_|Instructor reviewed as<br>failed|Resubmit|
|Assignment|Failed<br>(Atempt<br>= <br>2)<br>_(confgurable)_|Cooldown enforced|Wait 21 days|
|Assignment|Locked|Cooldown enforced|Must wait 21 days untl its<br>unlocked|
|Refecton|Draf|Save answers|Submit Refecton|
|Refecton|Submited (logged as an<br>event)|Awaitng review|-|
|Refecton|Pending Review|Awaitng review|-|
|Refecton|Pass|Instructor reviewed as<br>passed|Complete course|
|Refecton|Failed<br>(Atempt<br>< <br>2)<br>_(confgurable)_|Instructor reviewed as<br>failed|Resubmit|
|Refecton|Failed<br>(Atempt<br>= <br>2)<br>_(confgurable)_|Cooldown enforced|Wait 21 days|

### Business Rules

- All assessments must be passed

- Combined score required (X%)

- Specific assessments mandatory (list)

- Optional assessments (if any)

### Assignment & Reflection State Transition

|From State|Trigger|System Action|To State|Notes|
|---|---|---|---|---|
|Blank state|(Assignment)<br>Learner<br>uploads a fle<br>(Refecton) Clicks Save<br>draf|Saves submission|Draf||
|Draf|Learner clicks Submit|Validate<br>+ <br>persist<br>submission|Pending<br>Review|“Submited” logged as<br>event only|
|Pending<br>Review|Instructor marks Pass|Record outcome|Passed|Course<br>completon<br>eligible|
|Pending<br>Review|Instructor marks Fail|Record outcome|Failed|Retry rules apply|
|Failed|Retry limit exceeded|Lock assessment|Locked|Cooldown enforced|
|Locked|Cooldown elapsed|Unlock retry|Blank state|New atempt|

## 2. Module Quiz
A Module Quiz is a formative assessment designed to reinforce learning immediately after a module. Its primary goals are to:

- Help learners check understanding in the moment

- Reinforce key concepts through immediate feedback

- Build confidence before moving forward

- Encourage mastery without creating fear of failure
A Module Quiz does not gate overall course completion and is intentionally low-pressure.

### Business Rules

- Module quizzes are always auto-graded.

- Module quizzes are not mandatory, but become mandatory if a passing score is not
necessary.

- Module quizzes always show correct answers with an explanation.

- Module quizzes allow unlimited retries.

- Module quizzes are single-page experiences.

- Quiz remains accessible after completion for revision, but it doesn’t alter or save the
new score.

### Learning Flow

- Appears **at the end of a module.**

- Must be completed before the next module unlocks (configurable).

- Always tied to **one module only.**

- Cannot exist independently outside a module.
Lessons -> Module Quiz -> Next Module

### Structure of a Module Quiz

- **Question Characteristics**

- Typically **3–5 questions** (instructor configurable), with a minimum of 3 and a
maximum of 10. The system must not allow the instructor to add fewer than 3 or more than 10 questions.

- All questions are displayed **on a single page.**

- Question types supported:

- Single-choice (radio)

- Multiple-choice (checkbox)

- Questions are **auto-graded.**

- **Question Presentation**

- Learner sees:

- Question number

- Question text

- Answer options

- Navigation between questions is not required (single-page view)

### Submission & Feedback Behaviour

- **Submission Flow**

1. Learner selects answers

2. Clicks **Submit Answer**

3. System evaluates all responses instantly

- **Feedback Rules (Critical)**

- **Immediate feedback is mandatory**

- For each question:

- Correct answers are highlighted

- Incorrect selections are marked

- Explanation text is shown
Example feedback: “Correct answer: C AI systems learn patterns from data rather than thinking like humans.”

### Form Fields

### Quiz Metadata

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Quiz Title|Text Label|String|Yes|Quiz name|Course confg|Assessment ID|
|Assessment<br>Type|Hidden<br>Field|Enum|Yes|Module<br>/ <br>Course|System-<br>defned|Context|

### Question & Answer Fields

|Atrt ibutes|Text Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Queston<br>Text|Text Label|String|Yes|Queston<br>content|Assessment<br>confg|Queston ID|
|Answer<br>Optons|Radio Butons /<br>Checkboxes|Array|Yes|Opton list|Assessment<br>confg|Queston ID|
|Selected<br>Answer|Input State|Enum|Yes|Opton ID|User input|User acton|

### Quiz Feedback Fields

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Answer Status|Badge|Enum|Conditonal|Correct<br>/ <br>Incorrect|System-<br>generated|Submission|
|Correct<br>Answer<br>Indicator|Highlight|Boolean|Conditonal|True / False|System-<br>generated|Module Quiz|
|Explanaton Text|Text Label|String|Conditonal|Explanaton|Instructor<br>confg|Module Quiz|

### Buttons, Links & Icons

|Butot n /<br>Icon Label|Control<br>Type|OnClick<br>Event|Validation|Visible|Enabled|Navigate<br>To|Dependencies|
|---|---|---|---|---|---|---|---|
|Submit<br>Answer|Buton|Submit<br>answers|All questons<br>answered|Yes|Enabled|Result<br>view|Quiz|
|Cancel|Buton|Close<br>Module<br>Quiz<br>Page|None|Course Quiz|Enabled|Course<br>Summary<br>page|Queston<br>index|
|Complete<br>Module|Buton|Loads<br>next<br>module|Learner must<br>pass<br>the<br>module (if a<br>pass mark is<br>enabled)|Only<br>afer<br>the Learner<br>has<br>passed<br>(if<br>applicable)|Conditonal|Next<br>Module|Pass|

### Completion Logic

|Rule|Behaviour|
|---|---|
|Passing Score|Optonal (confgurable per module) Can have no passing score as well|
|Score Display|Always shown afer submission (if applicable)|
|Fail State|Allowed, non-blocking (if applicable)|
|Completon|Submission = completon (if no passing score)|

### Attempts & Cooldown Rules

|Rule|Behaviour|Data Source|
|---|---|---|
|Retake Limit|Unlimited|System-defned|
|Cooldown|None|System-defned|
|Score History|Latest score overwrites the previous|System-defned|
|Queston Order|Same unless randomised by the instructor|User-defned|

### Completion Criteria
A Module Quiz is considered **completed when**:

- The learner submits the quiz at least once.

- (optional) Instructor may configure a minimum score for module mastery tracking.

### Data Captured (for analytics only)
The system records:

- Number of attempts

- Time taken

- Question-level correctness

- Final score per attempt
These are used for:

- Content quality insights

- Instructor analytics

- Course improvement signals

### Edge Cases & Scenarios

|Scenario|System Behaviour|
|---|---|
|Learner exits mid-quiz|Progress not saved|
|Page refresh before submit|Answers reset|
|Network failure on submit|Retry submission|

## 3. Course Quiz
A Course Quiz is a summative assessment designed to validate that a learner has achieved the intended learning outcomes of the entire course. Its goals are to:

- Confirm end-to-end understanding

- Serve as a completion and certification gate

- Provide measurable proof of competence

- Maintain assessment integrity at scale
Unlike Module Quizzes, Course Quizzes carry consequences and are intentionally structured to be more controlled and deliberate.

### Business Rules

- Course Quiz is mandatory when enabled for a course.

- Auto-grading only.

- Learner must complete all modules before accessing the quiz.

- Max 3 attempts (default but configurable) allowed.

- After 3 failed attempts:

- Quiz is locked

- Learner must wait 30 days before retry

- Correct answers are not shown during the attempt.

- Explanations are shown only after submission (configurable).

- Quiz submission is atomic — partial submissions are not allowed.

- Passing the quiz:

- Marks course as completed

- Triggers certification (if enabled)

- Failing the quiz:

- Does not reset course progress

- Only affects assessment status

### Learning Flow

- Appears **after all modules are completed**

- Mandatory for course completion when enabled

- May be one of multiple completion methods (quiz OR assignment OR reflection)
Complete all modules -> Course Quiz and/or assignment -> Course Completion/Certification

### Structure of a Course Quiz

- **Question Characteristics**

- Typically **20–50 questions** (configurable by instructor) with a minimum of 20
and a maximum of 50. The system must not allow the instructor to add fewer than 20 or more than 50 questions.

- Questions are displayed **one per page.**

- Supported question types:

- Single-choice (radio)

- Multiple-choice (checkbox)

- Auto-graded only

- **Navigation**

- Start Quiz page with start quiz button

- Submit Answer/Next Question and Cancel navigation

- Progress Indicator: 7 of 30 Questions

### Submission & Feedback Behaviour

- **Submission**

1. Learner answers questions sequentially

2. Submits quiz at the final question

3. System evaluates responses in a single transaction

- **Feedback Rules (Important Distinction)**

- Correct answers are NOT shown immediately by default

- Post-submission feedback includes:

- Total score

- Pass / Fail status

- Detailed explanations are:

- Shown only after final submission

- Never shown question-by-question during attempt

### Form Fields

### Start Quiz Page
{Content}

## **Course Assessment: [course name]**

# **You’re almost there.**
This quiz helps confirm what you’ve learned across the course. Read each question carefully, and answer based on your understanding.

- You’ll see one question per page. There are **{{no. of questions}}** questions.

- You need to score **{{Pass Score}}%** to pass

- You have **{{Attempts Remaining}} attempt(s)** remaining
When you’re ready, click **Start Quiz** to begin. Good luck — you’ve got this. [button: Start Quiz]

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Course Name|Text Label<br>(H2)|String|Yes|Course Quiz<br>Name|Course<br>Confguraton|Course ID|
|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Start<br>Quiz<br>Heading|Text Label<br>(H1)|String|Yes|“You’re<br>almost there”|Course<br>Confguraton|Course ID|
|Start<br>Quiz<br>Body|Text Label|String|Yes|Body|Course<br>Confguraton|Course ID|
|No.<br>of<br>questons|Text Label|Integer|Yes|>20 and <50|Course<br>Confguraton|Course ID|
|Pass Score|Text Label|Integer<br>(%)|Yes|E.g. 50%|Course<br>Confguraton|Course ID|
|Atempts<br>Remaining|Text Label|Integer|Yes|E.g. 2|Course<br>Confguraton|Course ID|

### Quiz Metadata

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Quiz Title|Text<br>Label<br>(H1)|String|Yes|Course<br>Quiz<br>Name|Course<br>Confguraton|Course ID|
|Quiz Type|Hidden<br>Field|Enum|Yes|Module / Course<br>Quiz|System-<br>defned|Assessment<br>context|
|Atempts<br>Remaining|Text<br>Label|Integer|Yes|0–3|System-<br>generated|Atempt counter|
|Remaining<br>Time<br>(Optonal)|Text<br>Label|Time|Conditonal|mm:ss|System-<br>generated|Course<br>confguraton (if<br>enabled)|
|Progress<br>Indicator|Text<br>Label &<br>Bar|String|Yes|“Queston X of Y”|System-<br>generated|Queston index|
|Quiz Status|Hidden<br>Field|Enum|Yes|Not Started / In<br>Progress / Passed<br>/ Failed / Locked|System-<br>generated|Atempt logic|

### Question Display (One per page)

|Atrt ibutes|Text Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Queston<br>Number|Text Label|Integer|Yes|≥ 1|System-<br>generated|Queston order|
|Queston Text|Text Label|String|Yes|Queston<br>content|Assessment<br>Confg|Queston ID|
|Answer<br>Optons|Radio<br>/ <br>Checkbox|Array|Yes|Opton list|Assessment<br>Confg|Queston ID|
|Selected<br>Answer|Input State|Array|Yes|Opton ID(s)|Learner Input|User Acton|

### Submission & Results Summary

|Atrt ibutes|Text<br>Control|Data Type|Mandatory|Data<br>Values|Data Source|Data Dependency|
|---|---|---|---|---|---|---|
|Final Score|Text<br>Label|Percentage|Yes|0–100%|System-<br>generated|Submission|
|Result Status|Status<br>Badge|Enum|Yes|Passed /<br>Failed|System-<br>generated|Passing rules|
|Atempts<br>Remaining|Text<br>Label|Integer|Yes|0–2|System-<br>generated|Atempt counter (show<br>if results status is failed)|
|Result<br>Message|Text<br>Label|String|Yes|Result<br>text|System-<br>defned|Pass/Fail|
|Cooldown<br>Message|Text<br>Label|String|Conditonal|Retry<br>afer date|System-<br>generated|Lock state (if results<br>status is failed)|

### Buttons, Links & Icons

|Butot n /<br>Link / Icon<br>Label|Control<br>Type|OnClick<br>Event|Validation|Visible|Enabled|Navigate<br>To|Dependencies|
|---|---|---|---|---|---|---|---|
|Start Quiz|Buton|Launch<br>quiz<br>atempt|All modules<br>completed|Yes|Enabled|First<br>Queston|Course<br>completon<br>rules|
|Next<br>Queston|Buton|Save<br>answer &<br>load next|Answer<br>selected|Yes|Enabled|Next<br>queston|Queston index|
|Previous<br>Queston|Buton|Load<br>previous<br>queston|None|Yes|Enabled|Previous<br>queston|Queston index|
|Finish Quiz|Buton|Submit all<br>answers|All<br>questons<br>answered|Yes|Enabled|Result<br>Summary|Submission<br>validaton|
|View Result<br>Summary|Buton|Open<br>result<br>page|Quiz<br>submited|Yes|Enabled|Result<br>Summary|Submission|
|Retake<br>Quiz|Buton|Start new<br>atempt|Atempts<br>remaining ><br>0|Conditonal|Enabled|Quiz Start|Atempt<br>counter|
|Locked<br>Quiz Icon|Status<br>Icon|Display<br>lock state|None|Conditonal|Disabled|None|Cooldown<br>actve|

### Completion Logic

|Rule|Behaviour|
|---|---|
|Passing Score|Mandatory (e.g. 70%, 80%, 100%)|
|Score Display|Always shown afer submission|
|Pass State|Completes course|
|Rule|Behaviour|
|---|---|
|Fail State|Retry allowed (within limits)|

### Attempted & Cooldown Rules

|Rule|Behaviour|
|---|---|
|Max Atempts|3|
|Cooldown Afer Failures|30 days|
|Atempt Counter|Persistent|
|Queston Randomisaton|Optonal|

- After each attempt, remaining attempts decrease.

- After 3 failed attempts (configurable, but the default is 3), the quiz is locked, and the
learner must wait 30 days before retry.

### Completion Criteria

- A Course Quiz is considered completed when the learner achieves the configured
passing score.

- Completion triggers:

- Course marked as completed

- Certification generation (if enabled)

- Progress updates across dashboard & analytics

### Data Captured (for analytics)
The system records:

- Attempt count

- Time spent per attempt

- Final score per attempt

- Pass / fail outcome

- Cooldown trigger events
These are used for:

- Certification validity

- Compliance tracking

- Course quality evaluation

- Audit trails

### Edge Cases & Scenarios

|Scenario|System Behaviour|
|---|---|
|Browser refresh mid-quiz|Resume from last queston|
|Network failure|Atempt preserved|
|Time expiry (if enabled)|Auto-submit|
|Atempt exhausted|Lock quiz + show cooldown|
|Passing score changed post-atempt|Applies only to future atempts|

## 4. Assignment (Roadmap)
An Assignment is a summative, instructor-reviewed assessment used to evaluate a learner’s ability to apply learning through tangible output. Assignments are designed to:

- Assess real-world application of skills

- Validate practical competence

- Capture work that cannot be auto-graded

- Act as a course completion gate
Assignments always require human evaluation and are never auto-graded.

### Business Rules

- Assignments are file-upload only. Enforce a file size depending on the file type.

- Assignments are always instructor-reviewed.

- Course cannot be completed without a pass.

- Feedback is mandatory.

- Assignment attempts are strictly limited.

- Assignment content cannot be edited post-submission.

### Learning Flow

- Appears **after all modules are completed**

- Used as a **course-level completion requirement**

- May exist instead of or alongside a Course Quiz
Complete all modules -> Assignment submission -> Instructor Review -> Course Completion

### Assignment Structure

- **Core Characteristics**

- Single task / long-form prompt

- Learner must submit only a file

- No text-based answer field is provided

- Evaluation is based on the uploaded artefact

- **Supported File Types**

- PDF

- DOC / DOCX

- PPT / PPTX

- ZIP (for code/projects)

### Submission Behaviour

- **Learner Flow**

1. Learner views assignment instructions

2. Learner uploads the required file

3. Learner submits assignment

4. Assignment enters **Pending Review** state

- After submission, content becomes read-only.

### Feedback & Review Behaviour

- Instructor must:

- Read learner response

- Provide qualitative feedback based on a scoring mechanism.

- Provide a score which determines if the Learner has passed or failed.

- Feedback is shown only after instructor review.

- No automated feedback is generated.

### Form Fields

### Assignment Metadata & Rules

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Assessment<br>Title|Text<br>Label<br>(H1)|String|Yes|Assignment<br>name|Course<br>confguraton|Assessment ID|
|Instructons|Read-<br>only Text<br>Block|String|Yes|Rich text|Instructor<br>input|Assessment ID|
|Scoring<br>Matrix|Text<br>Label|String|Yes||Assessment<br>Scoring rules|Course<br>completon<br>rules|
|Atempts<br>Remaining|Text<br>Label|Integer|Yes,<br>should<br>show<br>if<br>reatemptng|>1|System-<br>generated|Atempt<br>counter|
|Status|Status<br>Badge|Enum|Yes|Draf<br>Submited<br>Pending Review<br>Passed<br>Failed<br>Locked|System-<br>generated|Submission +<br>review|

### Assignment Submission (File Upload Only)

|Atrt ibutes|Text Control|Data Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|File<br>Upload<br>Container|Upload<br>Component|Object|Yes|Multple<br>fles|System-<br>defned|Assessment<br>actve|
|Uploaded File|File Upload|File|Yes|Allowed<br>types only|Learner<br>upload|Validaton rules|
|File Name|Text Label|String|Yes|File name|System-<br>generated|Upload success|
|File Type|Text Label|String|Yes|PDF<br>DOC/DOC<br>ZIP fle|System-<br>generated|Upload success|
|File Size|Text Label|Integer<br>(KB/MB)|Yes|≤ max|System-<br>generated|Upload success|
|Replace File|Acton State|Boolean|Conditonal|True/False|System-<br>generated|Before<br>submission<br>only|
|Upload<br>Timestamp|Hidden Field|DateTime|Yes|ISO<br>datetme|System-<br>generated|Upload success|
|Submission<br>Timestamp|Hidden Field|DateTime|Conditonal|ISO<br>datetme|System-<br>generated|On submit|

### Feedback

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Status|Status<br>Badge|Enum|Yes|Pending Review|System-<br>generated|Instructor<br>acton|
|Pass<br>/ <br>Fail<br>Decision|Status<br>Badge|Enum|Conditonal|Passed<br>Failed|Admin<br>/ <br>Instructor<br>scoring|Review<br>completed|
|Reviewed<br>& <br>Graded By|Text<br>Label|Strin|Yes|Instructor<br>Name(s)|Instructor(s)|Course ID|
|Instructor<br>Feedback|Text<br>Block|String|Conditonal|Free text|Instructor<br>input|Review<br>completed|
|Score<br>(Optonal)|Text<br>Label|Integer|No|0–100|Admin<br>/ <br>Instructor<br>defned|Scoring<br>enabled|
|Grade<br>(Optonal)|Text<br>Label|Char|No|A, B, C, D|Admin<br>/ <br>Instructor<br>defned|Scoring<br>enabled|
|Review<br>Timestamp|Text<br>Label|DateTime|Conditonal|ISO datetme|System-<br>generated|Review<br>completed|

### Buttons, Links & Icons

|Butot n / Link / Icon<br>Label|Control Type|OnClick Event|Validation|Visible|Enabled|Navigate To|Dependencies|
|---|---|---|---|---|---|---|---|
|Upload File|Buton|Open fle picker|File type/size rules|Yes|Enabled|None|Assessment not locked|
|Remove File (X)|Icon|Remove selected fle|None|Conditonal|Enabled|None|File<br>selected<br>& <br>not<br>submited|
|Submit Assignment|Primary Buton|Submit fle for review|File required|Yes|Enabled|Confrmaton<br>state|Atempts remaining > 0 &<br>not locked|
|Cancel|Secondary Buton|Exit assessment|Confrm if the fle<br>is selected|Yes|Enabled|Previous Lesson|None|
|View Submission|Link|Open submited fle|Submission exists|Conditonal|Enabled|File<br>viewer/download|Submited|
|Retake Assignment|Buton|Start new atempt|Atempts<br>remaining > 0 and<br>not in cooldown|Conditonal|Enabled|New submission<br>form|Failed + atempts remain|
|Locked Icon|Status Icon|Show locked state|None|Conditonal|Disabled|None|Cooldown actve|
|Info Icon|Icon|Show<br>rules<br>(atempts/cooldown)|If Failed|Yes|Enabled|Tooltp/Modal|None|

### Completion Logic

|Condition|Outcome|
|---|---|
|Instructor provides Pass score|Course completed|
|Instructor provide Fail score|Retry allowed (if atempts remain)|
|Atempts exhausted|Cooldown enforced|

### Attempts & Cooldown Rules

|Rule|Behaviour|
|---|---|
|Atempt Limit|Max 2 (default but confgurable)|
|Cooldown|21 days afer 2 failed atempts (default by confgurable)|
|Resubmission|Allowed only if the instructor marks Fail|
|Auto-pass|Never allowed|

- If both attempts fail, assignment is locked, and the learner must wait 21 days
(configurable) before retrying.

### Completion Criteria

- Assignment is considered completed when the instructor provides a Pass score (based
on configured pass criteria).

- Completion triggers:

- Course marked as completed

- Certification generation (if enabled)

- Progress updates across dashboard & analytics

### Data Captured (for analytics & audit)

- File metadata (name, type, size)

- Submission timestamp

- Instructor feedback

- Pass / Fail decision

- Attempt count

- Cooldown state

### Edge Cases & Scenarios

|Scenario|System Behaviour|
|---|---|
|Unsupported fle uploaded|Block submission|
|Scenario|System Behaviour|
|---|---|
|File exceeds size limit|Block submission|
|Instructor does not review|Reminder/escalaton|
|Course archived mid-review|Review stll allowed|

## 5. Reflection (Roadmap)
A Reflection is a qualitative, instructor-reviewed assessment designed to evaluate thinking, understanding, and personal insight, rather than output quality. Reflections are used to:

- Encourage introspection

- Assess conceptual understanding

- Capture learning in context

- Support human-centred evaluation

### Business Rules

- Reflections always require text input. No file upload feature.

- At least one text response must be provided (and if multiple prompts exist, all
mandatory prompts must be answered).

- Submission is blocked if required text is empty.

- Instructor review is mandatory.

- Course cannot be completed without a pass.

- Feedback must be recorded.

- Reflection attempts are limited.

- Automated grading is prohibited.

### Learning Flow

- Appears **after all modules are completed.**

- Used as a **course-level completion requirement.**

- Can exist independently or alongside quizzes/assignments.
Complete all modules → Reflection Submission → Instructor Review → Course Completion

### Reflection Structure

- **Core Characteristics**

- One or more **open-ended questions. Supports l** ong-form text response

- Text-based response is **mandatory.**

- No “right or wrong” answers

### Submission Behaviour

- **Learner Flow**

1. Learner reads reflection prompt(s)

2. Learner answers open-ended questions

3. Learner submits reflection

4. Reflection enters **Pending Review** state

### Feedback & Review Behaviour

- Instructor must:

- Read learner response

- Provide qualitative feedback

- Provide a score which determines if the Learner has passed or failed.

- Scores or grades can be shown, but showing one is mandatory.

- Feedback is shown only after the review concludes.

- No automated feedback.

### Form Fields

### Reflection Metadata & Rules

|Atrt ibutes|Text Control|Data Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Assessment<br>Title|Text Label|String|Yes|Refecton ttle|Course<br>confguraton|Assessment<br>ID|
|Instructons|Read-only<br>Text Block|String|Yes|Rich text|Instructor<br>input|Assessment<br>ID|
|Scoring<br>Matrix|Text Label|String|Yes||Assessment<br>Scoring rules|Course<br>completon<br>rules|
|Atrt ibutes|Text Control|Data Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Atempts<br>Remaining|Text Label|Integer|Yes, should<br>show<br>if<br>reatemptng|>1|System-<br>generated|Atempt<br>counter|
|Status|Status Badge|Enum|Yes|Draf<br>Submited<br>Pending Review<br>Passed<br>Failed<br>Locked|System-<br>generated|Submission<br>+ review|

### Reflection Submission

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Refecton<br>Response Container|Form<br>Secton|Object|Yes|1..N prompts|System-<br>defned|Assessment<br>actve|
|Prompt/Queston|Text<br>Label|String|Yes|Queston|Instructor-<br>defned|Assessment<br>ID|
|Response Text (per<br>prompt)|Text Area|String|Yes|Max<br>characters<br>(e.g. 2000)|Learner<br>input|Prompt ID|
|Word/Char Counter|Text<br>Label|Integer|Yes|0..max|System-<br>generated|Input actve|
|Submission<br>Timestamp|Hidden<br>Field|DateTime|Conditonal|ISO datetme|System-<br>generated|On submit|

### Feedback

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Status|Status<br>Badge|Enum|Yes|Pending<br>Review|System-generated|Instructor<br>acton|
|Pass<br>/ <br>Fail<br>Decision|Status<br>Badge|Enum|Conditonal|Passed<br>/ <br>Failed|Admin / Instructor<br>scoring|Review<br>completed|
|Reviewed<br>& <br>Graded By|Text<br>Label|Strin|Yes|Instructor<br>Name(s)|Instructor(s)|Course ID|
|Instructor<br>Feedback|Text<br>Block|String|Conditonal|Free text|Instructor input|Review<br>completed|
|Score<br>(Optonal)|Text<br>Label|Integer|No|0–100|Admin / Instructor<br>defned|Scoring<br>enabled|
|Grade<br>(Optonal)|Text<br>Label|Char|No|A, B, C, D|Admin / Instructor<br>defned|Scoring<br>enabled|
|Review<br>Timestamp|Text<br>Label|DateTime|Conditonal|ISO datetme|System-generated|Review<br>completed|

### Buttons, Links & Icons

|Butot n / Link /<br>Icon Label|Control Type|OnClick Event|Validation|Visible|Enabled|Navigate To|Dependencies|
|---|---|---|---|---|---|---|---|
|Save Draf|Buton|Save current responses|None|Optonal|Enabled|Same page|Draf enabled|
|Submit Refecton|Primary<br>Buton|Submit<br>responses<br>for<br>review|Required text present|Yes|Enabled if<br>valid|Confrmaton<br>pop-up|Atempts remaining > 0<br>& not locked|
|Cancel|Secondary<br>Buton|Exit assessment|Save text and then confrm<br>to cancel|Yes|Enabled|Previous lesson|None|
|View Submission|Link|View submited response|Submission exists|Conditonal|Enabled|Read-only view|Submited|
|Retake Refecton|Buton|Start new atempt|Atempts remaining > 0<br>and not in cooldown|Conditonal|Enabled|New<br>atempt<br>form|Failed + cooldown rules|
|Locked Icon|Status Icon|Show locked state|None|Conditonal|Disabled|None|Cooldown actve|
|Info Icon|Icon|Show<br>rules<br>(atempts/cooldown)|If Failed|Yes|Enabled|Tooltp/Modal|None|

### Completion Logic

|Condition|Outcome|
|---|---|
|Instructor provides Pass score|Course completed|
|Instructor provides Fail score|Retry allowed|
|Atempts exhausted|Cooldown enforced|

### Attempts & Cooldown Rules

|Rule|Behaviour|
|---|---|
|Atempt Limit|Max 2|
|Cooldown|3 days afer failure|
|Resubmission|Allowed if instructor provides a Fail score|
|Auto-pass|Never allowed|

### Edge Cases & Scenarios

|Scenario|System Behaviour|
|---|---|
|Empty response/No fle upload|Block submission|
|Instructor delays review|Reminder/escalaton|
|Course archived|Review stll allowed|

### Data Captured

- Text response

- Submission timestamp

- Instructor feedback

- Pass / Fail decision

- Attempt count

- Cooldown state

#### 6.10.4. Completion & Certification Page
The Course Completion & Certification page is displayed immediately after a learner completes a course. It confirms completion, summarises results, and provides certificate access when certification is enabled and generated. The page supports two course completion outcomes:

- **Completion with Certificate**

- **Completion without Certificate**
The Course Completion & Certification Page will have the following sections:

- Completion Header

- Course Details

- Certification Details

- Next Steps

### Business Rules

- System shall display completion confirmation only when **Course Status = Completed** .

- If certification is enabled:

- Certificate shall be generated automatically upon completion.

- If certificate generation is not available (a physical certificate is given), UI shall
display a **certificate** **pending** state. Admin must be able to manually change the certificate state to the **certificate provided.**

- If certification is not enabled, the certificate section shall be hidden.

- Learner shall be able to **view certificate** only when the certificate exists.

- Learner shall be able to **download certificate** only when the certificate exists.

- Certificate data must match course metadata (course title, learner name, completion date,
certificate ID).

### Flow
System shall navigate the learner to the Course Completion & Certification page when:

- Course status transitions to **Completed**, AND

- The completion requirement is satisfied based on the course configuration:

- Course Quiz passed (auto-graded), OR

- Assignment passed (instructor-reviewed), OR

- Reflection passed (instructor-reviewed)

### Display Behaviour by Certificate State

|Course Completion<br>State|Certification<br>Enabled|Certificate<br>Generated|Certificate<br>Status|Page Behaviour|
|---|---|---|---|---|
|Completed|No|N/A|Not Available|Show completon confrmaton only;<br>hide certfcate actons|
|Completed|Yes|No|Pending<br>Provided<br>(Physical<br>Certfcate)|Show “Certfcate pending” message<br>(Physical certfcate); disable certfcate<br>actons|
|Completed|Yes|Yes|Generated<br>(Online<br>Certfcate)|Show<br>certfcate<br>preview<br>card<br>+ <br>View/Download butons|

### Form Fields

### Completion Header

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Completon<br>Heading|Text<br>Label<br>(H1)|String|Yes|“Course Completed!”|System-<br>defned|Course status =<br>Completed|
|Completon<br>Subtext|Text<br>Label|String|Yes|“You’ve<br>successfully<br>completed<br>{{Course<br>Name}}.”|System-<br>generated|Course ID|
|Celebraton<br>Icon / Graphic|Icon<br>/ <br>Image|Asset|No|Confet / badge|System-<br>defned|None|
|Completon<br>Date|Text<br>Label|Date|Yes|DD/MM/YYYY|LMS<br>backend|Course<br>completon<br>record|
|Certfcate<br>Status|Status<br>Badge|Enum|Conditonal|Generated<br>Pending<br>Not Available|System-<br>generated|Certfcaton<br>rules|

### Completion Summary Card

|Atrt ibutes|Text Control|Data Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Course Name|Text<br>Label<br>(H2)|String|Yes|e.g.<br>“AI<br>Fundamental<br>s”|Course<br>metadata|Course ID|
|Atrt ibutes|Text Control|Data Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Course<br>Thumbnail|Image|PNG/JPG|No|Course image|Course<br>metadata|Course ID|
|Completon<br>Method|Text Label|Enum|Yes|Quiz<br>/ <br>Assignment /<br>Refecton|System-<br>generated|Course<br>completon<br>rule|
|Final<br>Score<br>(Quiz and/or<br>assignment)<br>(optonal)|Text Label|Percentage|Conditonal|0–100%|Assessment<br>engine|Completon<br>method<br>= <br>Quiz and/or<br>assignment|
|Final<br>Grade<br>(Quiz and/or<br>assignment)<br>(optonal)|Text Label|Char|Conditonal|A, B, C, D|Assessment<br>engine|Completon<br>method<br>= <br>Quiz and/or<br>assignment|
|Atempt<br>Count (Quiz)|Text Label|Integer|Conditonal|≥ 1|Assessment<br>engine|Completon<br>method<br>= <br>Quiz|
|Atempt<br>Count<br>(Assignment/<br>Refecton)|Text Label|Integer|Conditonal|≥ 1|Assessment<br>engine|Completon<br>method<br>= <br>Assignment/<br>Refecton|
|Instructor<br>Review<br>Outcome|Text Label|Enum|Conditonal|Passed|Instructor<br>review|Completon<br>method<br>= <br>Assignment/<br>Refecton|
|Skills Earned|Tag List|Array(String)|No|Skill tags|Skill mapping<br>engine|Course<br>mapped<br>to<br>skills|

### Certification Section (Conditional)

- If the certificate is not enabled, the certificate status shall be Not Available, and this
section will be hidden.

- If the certificate is enabled, but certificate generation is pending.

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Certfcaton<br>Title|Text<br>Label<br>(H3)|String|Conditonal|“Your Certfcate”|System-defned|Certfcaton<br>enabled|
|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Certfcate<br>Type|Text<br>Label|String|Yes|Digital<br>Printed|Course<br>confguraton<br>rules|Course<br>confguraton|
|Certfcate<br>Status|Status<br>Badge|Enum|Conditonal|Generated<br>(digital certfcate)<br>Pending<br>(physical certfcate)<br>Provided<br>(physical certfcate)<br>Not<br>Available<br>(No<br>certfcate)|System-<br>generated|Certfcaton<br>rules|
|Pending<br>Certfcate<br>Status|Text<br>Label|String|Conditonal|“Your certfcate is<br>being<br>prepared.<br>You’ll<br>be<br>notfed<br>once it’s ready.”|System-<br>generated|Certfcaton<br>rules|
|Not Available<br>Certfcate<br>Status|Text<br>Label|String|Conditonal|“This<br>course<br>is<br>complete.<br>A <br>certfcate<br>is<br>not<br>issued<br>for<br>this<br>course.”|System-<br>generated|Certfcaton<br>rules|
|Certfcate ID|Text<br>Label|String|Conditonal|Unique ID|Certfcate<br>service|Certfcate exists|
|Issued By|Text<br>Label|String|Conditonal|Ziksa / Org Name|System-<br>generated|Certfcaton<br>enabled|
|Issue Date|Text<br>Label|Date|Conditonal|DD/MM/YYYY|Certfcate<br>service|Certfcate exists|
|Validity|Text<br>Label|String|No|“12 months” / “No<br>Expiry”|Course rules|Certfcaton<br>enabled|
|View<br>Certfcate|Buton|Acton|Conditonal|View certfcate|Opens<br>certfcate in a<br>new tab|Certfcate<br>is<br>enabled<br>& <br>generaton<br>is<br>done|

### Certificate Viewer Page

|Atrt ibutes|Text Control|Data Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Certfcate<br>Document|Embedded<br>Viewer|PDF/Image|Yes|Certfcate<br>fle|Certfcate<br>service|Certfcate<br>exists|
|Certfcate<br>Metadata Panel|Text panel|Object|Yes|ID,<br>date,<br>validity|Certfcate<br>service|Certfcate<br>exists|

### Next Steps Panel
This section should show what’s next for the learner in their learning journey. It will show 2 recommendation lanes based on:

- **Similar Courses:** These courses are similar to the course the learner just completed.

- **Courses based on your future**

|Atrt ibutes|Text<br>Control|Data<br>Type|Mandatory|Data Values|Data Source|Data<br>Dependency|
|---|---|---|---|---|---|---|
|Next<br>Steps<br>Title|Text<br>Label|String|Yes|“What’s next?”|System-defned|None|
|Next<br>Steps<br>Message|Text<br>Label|String|Yes|“Contnue<br>your<br>learning journey with<br>these recommended<br>courses.”|System-defned|None|
|Similar<br>Courses<br>Preview|Carousel<br>(5 cards)|Object|No|5 course tles|Recommendaton<br>engine|Learner<br>profle|
|Courses<br>based<br>on<br>your future|Carousel<br>(5 cards)|Object|No|5 course tles|Recommendaton<br>engine|Learner<br>onboarding<br>step 3|

### Buttons, Links & Icons

### Completion & Certification Page

|Butot n /<br>Link / Icon<br>Label|Control<br>Type|OnClick<br>Event|Validation|Visible|Enabled|Navigate To|Dependencies|
|---|---|---|---|---|---|---|---|
|View<br>Certfcate|Buton|Open<br>certfcate<br>viewer|Certfcate<br>exists|Conditonal|Enabled if<br>available|Certfcate<br>Viewer<br>Page|Certfcate<br>status<br>= <br>Available|
|Share<br>Certfcate|Buton|Generate<br>shareable<br>link|Policy<br>enabled|Optonal|Enabled if<br>allowed|Share<br>modal|Sharing<br>enabled|
|Go<br>to<br>Dashboard|Buton|Navigate to<br>learner<br>dashboard|None|Yes|Enabled|Learner<br>Dashboard|User logged in|

### Certificate Viewer Page

|Butot n / Link /<br>Icon Label|Control<br>Type|OnClick Event|Validation|Visible|Enabled|Navigate<br>To|Dependencies|
|---|---|---|---|---|---|---|---|
|Download|Buton|Download<br>certfcate|Exists|Yes|Enabled|File<br>download|Certfcate<br>exists|
|Print (Optonal)|Buton|Print<br>certfcate|Exists|Optonal|Enabled|Print dialog|Browser<br>support|
