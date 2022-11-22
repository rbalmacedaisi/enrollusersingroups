<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * This plugin is used to facilitate the manual enrollment process so admins can enroll users in groups.
 *
 * @package    local_enrollusersingroups
 * @copyright  2022 Solutto Consulting LLC. <dev@soluttoconsulting.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

/**
 * When we are inside a course page, we need to add a AMD js file.
 */
function local_enrollusersingroups_extend_navigation_course($navigation, $course, $context)
{
    global $PAGE;
    if (has_capability('moodle/course:enrolreview', $context)) {
        // If we are inside the participants page, we need to add a AMD js file.
        if ($PAGE->pagetype == 'course-view-participants' || $PAGE->pagetype == 'course-view-topics' || $PAGE->pagetype == 'course-view-tiles') {
            $PAGE->requires->js_call_amd('local_enrollusersingroups/main', 'init');
        }

    }
}
