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
 * This file contains the class that define the local_enrollusersingroups_get_roles_for_courses.
 * 
 * @package    local_enrollusersingroups_core
 * @copyright  2022 Gilson Rincón <dev@soluttoconsulting.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

namespace local_enrollusersingroups;

use external_api;
use external_function_parameters;
use external_value;
use external_single_structure;
use external_multiple_structure;
use context_course;


defined('MOODLE_INTERNAL') || die();

require_once($CFG->libdir . '/externallib.php');

/**
 * External function 'local_soluttolms_core_get_roles_for_courses' implementation.
 *
 * @package     local_enrollusersingroups_core
 * @category    external
 * @copyright   2022 Solutto Consulting <devs@soluttoconsulting.com>
 * @license     https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class get_roles_for_courses extends external_api {

    /**
     * Returns description of method parameters.
     *
     * @return external_function_parameters
     */
    public static function execute_parameters() {
        return new external_function_parameters(
            array(
                'courseid' => new external_value(PARAM_INT, 'Course id', VALUE_DEFAULT, 0),
            )
        );
    }

    /**
     * Delete a folder.
     *
     * @param string $folder Folder name.
     * @return array
     */
    public static function execute($courseid) {
        global $DB;

        // Validate the parameters passed to the function.
        $params = self::validate_parameters(self::execute_parameters(), array(
            'courseid' => $courseid,
        ));

        // Get the list of roles that can be assigned in the course context.
        $roles = get_assignable_roles(context_course::instance($courseid), ROLENAME_BOTH, false);
        
        return ['roles' => json_encode($roles)];
    }

    /**
     * Returns description of method result value.
     *
     * @return external_description
     */
    public static function execute_returns() {         
        return new external_multiple_structure(
            new external_single_structure(
                array(
                    'roles' => new external_value(PARAM_RAW, 'A JSON string with the information related to the roles.'),
                )
            )
        );
    }
}
