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
 * This file contains the class that define the local_enrollusersingroups_enroll_users.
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
use enrol_manual_external;


defined('MOODLE_INTERNAL') || die();

require_once($CFG->libdir . '/externallib.php');

// Require the enroll lib.
require_once($CFG->libdir . '/enrollib.php');

// Require the externallib of the manual enrollment method.
require_once($CFG->dirroot . '/enrol/manual/externallib.php');

/**
 * External function 'local_soluttolms_core_enroll_users' implementation.
 *
 * @package     local_enrollusersingroups_core
 * @category    external
 * @copyright   2022 Solutto Consulting <devs@soluttoconsulting.com>
 * @license     https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class enroll_users extends external_api {

    /**
     * Returns description of method parameters.
     *
     * @return external_function_parameters
     */
    public static function execute_parameters() {
        return new external_function_parameters(
            array(
                'courseid' => new external_value(PARAM_INT, 'Course ID'),
                'roleid' => new external_value(PARAM_INT, 'Role ID'),
                'userids' => new external_value(PARAM_TEXT, 'List of user IDs separated by comma (,).'),
                'groupid' => new external_value(PARAM_INT, 'Group ID'),
            )
        );
    }

    /**
     * Delete a folder.
     *
     * @param string $folder Folder name.
     * @return array
     */
    public static function execute($courseid, $roleid, $userids, $groupid) {
        global $DB;
        
        // Validate the parameters.
        $params = self::validate_parameters(self::execute_parameters(), array(
            'courseid' => $courseid,
            'roleid' => $roleid,
            'userids' => $userids,
            'groupid' => $groupid,
        ));

        // Make sure that the current user has the capability to manage groups.
        $context = \context_course::instance($courseid);

        // Get the list of user IDs.
        $userids = explode(',', $userids);

        // Get the group.
        $group = $DB->get_record('groups', array('id' => $groupid), '*', MUST_EXIST);

        // Is this group related to the course?
        if ($group->courseid != $courseid) {
            return ['success' => true, 'msg' => "The group doesn't belings to the course."];
        }

        // Enroll the users in the group.
        foreach ($userids as $userid) {
            // Enroll the user.
            enrol_manual_external::enrol_users(array(
                'enrolments' => array(
                    array(
                        'roleid' => $roleid,
                        'userid' => $userid,
                        'courseid' => $courseid,
                    )
                )
            ));

            groups_add_member($group, $userid);
        }
        
        return ['success' => true, 'msg' => 'ok'];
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
                    'success' => new external_value(PARAM_BOOL, 'Success'),
                    'msg' => new external_value(PARAM_TEXT, 'Message'),
                )
            )
        );
    }
}
