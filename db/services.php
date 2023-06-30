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
 * This is the services definition for the plugin.
 * 
 * @package    local_enrollusersingroups_core
 * @copyright  2022 Gilson Rincón <dev@soluttoconsulting.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

$functions = array(
    'local_enrollusersingroups_search_users' => array(
        'classname' => 'local_enrollusersingroups\search_users',
        'methodname' => 'execute',
        'classpath' => 'local/enrollusersingroups/classes/external/search_users.php',
        'description' => 'Search users by name or email',
        'type' => 'read',
        'ajax' => true,
        'services' => array(MOODLE_OFFICIAL_MOBILE_SERVICE)
    ),
    'local_enrollusersingroups_get_roles_for_courses' => array(
        'classname' => 'local_enrollusersingroups\get_roles_for_courses',
        'methodname' => 'execute',
        'classpath' => 'local/enrollusersingroups/classes/external/get_roles_for_courses.php',
        'description' => 'This function returns the roles for the courses',
        'type' => 'read',
        'ajax' => true,
        'services' => array(MOODLE_OFFICIAL_MOBILE_SERVICE)
    ),
    'local_enrollusersingroups_enroll_users' => array(
        'classname' => 'local_enrollusersingroups\enroll_users',
        'methodname' => 'execute',
        'classpath' => 'local/enrollusersingroups/classes/external/enroll_users.php',
        'description' => 'This function enrolls users in courses',
        'type' => 'write',
        'ajax' => true,
        'services' => array(MOODLE_OFFICIAL_MOBILE_SERVICE)
    ),
);
