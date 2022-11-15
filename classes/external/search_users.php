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
 * This file contains the class that define the local_enrollusersingroups_search_users.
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


defined('MOODLE_INTERNAL') || die();

require_once($CFG->libdir . '/externallib.php');

/**
 * External function 'local_soluttolms_core_search_users' implementation.
 *
 * @package     local_enrollusersingroups_core
 * @category    external
 * @copyright   2022 Solutto Consulting <devs@soluttoconsulting.com>
 * @license     https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class search_users extends external_api {

    /**
     * Returns description of method parameters.
     *
     * @return external_function_parameters
     */
    public static function execute_parameters() {
        return new external_function_parameters(
            array(
                'search' => new external_value(PARAM_TEXT, 'Search string', VALUE_DEFAULT, ''),
            )
        );
    }

    /**
     * Delete a folder.
     *
     * @param string $folder Folder name.
     * @return array
     */
    public static function execute($search = '') {
        global $DB;
        
        // Validate the parameters.
        $params = self::validate_parameters(self::execute_parameters(), array(
            'search' => $search,
        ));

        // SQL query to search users by firstname, lastname or email.
        $sql = "SELECT id, firstname, lastname, email
                FROM {user}
                WHERE (firstname LIKE '%$search%' 
                    OR lastname LIKE '%$search%' 
                    OR email LIKE '%$search%'
                    ) AND deleted = 0 AND suspended = 0 AND confirmed = 1
                ORDER BY firstname, lastname, email";

        $users = $DB->get_records_sql($sql, array());
        $users = array_values($users);
        
        return $users;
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
                    'id' => new external_value(PARAM_INT, 'User ID'),
                    'firstname' => new external_value(PARAM_TEXT, 'User firstname'),                     'lastname' => new external_value(PARAM_TEXT, 'User lastname'),                     'email' => new external_value(PARAM_TEXT, 'User email')
                )
            )
        );
    }
}