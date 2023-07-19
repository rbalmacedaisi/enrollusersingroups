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
 * This is the main JS file for this plugin
 *
 * @copyright 2021 Solutto Consulting <dev@soluttoconsulting.com>
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import * as Ajax from 'core/ajax';
import * as Str from 'core/str';
export const init = () => {
    // eslint-disable-next-line no-console
    groupModal();
};

const groupModal = async () => {
    const title_modal = await Str.get_string('pluginname', 'local_enrollusersingroups');
    const addUserBtn = await Str.get_string('btn_add_user', 'local_enrollusersingroups');
    const cancelBtn = await Str.get_string('cancel', 'local_enrollusersingroups');
    const enrollmentOptions = await Str.get_string('enrollment_options', 'local_enrollusersingroups')
    const selectUsersLabel = await Str.get_string('select_users_label', 'local_enrollusersingroups')
    const selectedItemsLabel = await Str.get_string('select_items_label', 'local_enrollusersingroups')
    const selectUsersInstruction = await Str.get_string('select_users_instruction_label', 'local_enrollusersingroups')
    const noSelectedUsersLabel = await Str.get_string('no_selected_users_label', 'local_enrollusersingroups')
    const assignRoleLabel = await Str.get_string('assign_role_label', 'local_enrollusersingroups')
    const assignGroupLabel = await Str.get_string('assign_group_label', 'local_enrollusersingroups')
    const groupsButtonLabel = await Str.get_string('groups_button_label', 'local_enrollusersingroups')


    const groupOptions = []

    const new_div_content = document.createElement('div');
    let htmlLp = `<button class="btn btn-primary my-1 ml-2" data-toggle="modal" data-target="#groupsModal" id="btnGroupsModal" style="display: none;">${groupsButtonLabel}</button>`;
    new_div_content.innerHTML = htmlLp;
    document.querySelector('div[data-table-uniqueid]').appendChild(new_div_content);
    const new_modal_content = document.createElement('div');

    let htmModal = `<div class="modal fade" id="groupsModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog modal-dialog-scrollable modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title text-center w-100 font-weight-bold" id="exampleModalLabel">${title_modal}</h5>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="container">
                        <fieldset class="clearfix containsadvancedelements" id="id_main">
                            <legend class="ftoggler">${enrollmentOptions}</legend>
                            <div class="fcontainer clearfix">
                                <div id="fitem_id_groups_userlist" class="form-group row fitem">
                                    <div class="col-md-3 col-form-label d-flex pb-0 pr-md-0">
                                        <label class="d-inline word-break " for="">
                                            ${selectUsersLabel}
                                        </label>
                                        <div class="ml-1 ml-md-auto d-flex align-items-center align-self-start"></div>
                                    </div>

                                    <div class="col-md-9 form-inline align-items-start felement" data-fieldtype="autocomplete">
                                        <input type="hidden" name="userlist" value="_qf__force_multiselect_submission">
                                        <select class="custom-select" id="" multiple=""aria-hidden="true" data-aria-hidden-tab-index="" tabindex="-1"           style="visibility: hidden; display: none;">
                                        </select>
                                        <div class="form-control-feedback invalid-feedback" id="id_error_userlist2"></div>
                                        <span class="sr-only" id="">${selectedItemsLabel}</span>
                                        
                                        <div class="form-autocomplete-selection w-100 form-autocomplete-multiple" id="results" aria-labelledby="" role="listbox" aria-atomic="true" tabindex="0" aria-multiselectable="true">
                                            <span class="mb-3 mr-1" id="notselected">${noSelectedUsersLabel}</span>
                                            <div class="form-control-feedback invalid-feedback" id="selected-user-empty-error" style="display:none;">${selectUsersInstruction}</div>
                                        </div>
                                        
                                        <div class="d-md-inline-block mr-md-2 position-relative">
                                            <input type="text" id="dataUsers" class="form-control" list="" placeholder="Buscar" role="combobox" aria-expanded="false" autocomplete="off" autocorrect="off" autocapitalize="off" aria-autocomplete="list" aria-owns="" data-multiple="multiple" data-fieldtype="autocomplete" style="min-width: 6ch;">
                                            <span class="form-autocomplete-downarrow position-absolute p-1" id="autocomplete-downarrow">▼</span>
                                        </div>
                                        <ul class="form-autocomplete-suggestions" id="user-list" aria-hidden="true" tabindex="-1" style="display: none;"></ul>
                                    </div>
                                </div>
                            
                                <div id="fitem_id_roletoassign" class="form-group row fitem ">
                                    <div class="col-md-3 col-form-label d-flex pb-0 pr-md-0">
                                        <label class="d-inline word-break " for="id_roletoassign">
                                            ${assignRoleLabel}
                                        </label>
                        
                                        <div class="ml-1 ml-md-auto d-flex align-items-center align-self-start"></div>
                                    </div>
                                    <div class="col-md-9 form-inline align-items-start felement" data-fieldtype="select">
                                        <select class="custom-select" name="roletoassign" id="id_roletoassign">
                                        </select>
                                        <div class="form-control-feedback invalid-feedback" id="id_error_roletoassign"></div>
                                    </div>
                                </div>

                                <div id="fitem_id_groupstoassign" class="form-group row fitem ">
                                    <div class="col-md-3 col-form-label d-flex pb-0 pr-md-0">
                                        <label class="d-inline word-break " for="id_groupstoassign">
                                            ${assignGroupLabel}
                                        </label>
                        
                                        <div class="ml-1 ml-md-auto d-flex align-items-center align-self-start"></div>
                                    </div>
                                    
                                    <div class="col-md-9 form-inline align-items-start felement" data-fieldtype="select">
                                        <select class="custom-select" name="groupstoassign" id="id_groupstoassign"></select>
                                        <div class="form-control-feedback invalid-feedback" id="id_error_groupstoassign"></div>
                                    </div>
                                </div>
                            </div>
                        </fieldset>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-primary" id="adduser">${addUserBtn}</button>
                    <button type="button" class="btn btn-secondary" data-dismiss="modal" id="cancel-button">${cancelBtn}</button>
                </div>
            </div>
        </div>
    </div>`;
    new_modal_content.innerHTML = htmModal;
    document.querySelector('body').appendChild(new_modal_content);

    const inputDownArrow = document.getElementById('autocomplete-downarrow')
    const input = document.getElementById('dataUsers');
    const list = document.getElementById("user-list");
    const enrolButton = document.getElementById("adduser");
    const cancelButton = document.getElementById("cancel-button");
    const role_options = document.getElementById('id_roletoassign')
    const groups_options = document.getElementById('id_groupstoassign')
    const result = document.getElementById('results')
    const groupsModal = document.getElementById('groupsModal')



    const urlParams = new URLSearchParams(window.location.search);
    const courseid = urlParams.get('id');

    let data = [];
    let selectedUsers = []

    //This event listener open and close the user's dropdown with the select arrow
    inputDownArrow.addEventListener('click', e => {
        if (list.style.display === "block") {
            list.style.display = 'none';
        }
        else if (list.style.display === "none" && data.length) {
            list.style.display = 'block';
        }
    })

    var elemento = document.getElementById("user-list");
    document.addEventListener("mousedown", function (evento) {
        if (evento.target !== elemento && !elemento.contains(evento.target)) {
            if (list.style.display === "block") {
                list.style.display = 'none';
            }
        }
    });

    //This event listener search for the potential users to be enrolled in the course
    input.addEventListener('input', function (e) {
        const promise = Ajax.call([{
            methodname: 'core_enrol_get_potential_users',
            args: {
                courseid,
                enrolid: 1598,
                page: 0,
                perpage: 110,
                search: input.value,
                searchanywhere: true,
            }
        },]);
        promise[0].done(function (response) {
            data = [];
            for (const element of response) {

                if (!selectedUsers.includes(`${element.id}`)) {
                    data.push({
                        id: element.id,
                        fullname: element.fullname,
                        email: element.email,
                        profileimageurlsmall: element.profileimageurlsmall
                    })
                }

            }
            list.innerHTML = '';
            data.forEach(item => {
                list.innerHTML += `<li role="option" id="${item.id}" aria-selected="false" class="itemuser" data-icon="${item.profileimageurlsmall}">
                    <span>
                        <img height="12" src="${item.profileimageurlsmall}" alt="" role="presentation">
                        <span>${item.fullname}</span>
                        <span><small>${item.email}</small></span>
                    </span>
                </li>`;
            });
            list.style.display = "block";

            //For every result in the user's dropdown, add a event listener on click that add the selected user to the users to be enrolled
            document.querySelectorAll("li.itemuser").forEach(el => {
                el.addEventListener("click", e => {
                    let id = el.id
                    let text = el.textContent
                    let img = el.getAttribute("data-icon");
                    selectedUsers.push(id)

                    document.getElementById('selected-user-empty-error').style.display = 'none'
                    document.getElementById('notselected').style.display = "none";
                    result.innerHTML += `<span role="option" data-value="${id}" aria-selected="true" class="badge user-badge badge-info mb-3 mr-1" style="font-size: 100%" id="" data-active-selection="true">
                        <span class="removeitem" aria-hidden="true">×</span>
                        <span>
                            <img height="12" src="${img}" alt="" role="presentation">
                            <span>${text}</span>
                        </span>
                    </span>`;
                    el.remove()

                    //This loop add the remove user functionality for every user picked up
                    const remove_buttons = document.getElementsByClassName('removeitem')
                    for (const button of remove_buttons) {
                        button.addEventListener(
                            'click', e => {
                                selectedUsers.splice(selectedUsers.indexOf(e.target.parentNode.dataset.value), 1);
                                e.target.parentNode.remove()
                                if (!selectedUsers.length) {
                                    document.getElementById('notselected').style.display = "block";
                                }
                            }
                        )
                    }
                });

            });


        }).fail(function (response) {
            window.console.error(response);
        });
    });


    //This Ajax call look for the available course groups and add them to the group select tag
    const groups_promise = Ajax.call([{
        methodname: 'core_group_get_course_groups',
        args: {
            courseid,
        }
    },]);
    groups_promise[0].done(function (response) {
        groups_options.innerHTML = '';
        response.forEach(element => {
            groupOptions.push({
                courseid: element.courseid,
                id: element.id,
                idnumber: element.idnumber,
                name: element.name
            })
            groups_options.innerHTML += `<option value="${element.id}">${element.name}</option>`;
        });
        window.console.log('btnGroupsModal', response, response.length)
        if (response.length != 0) {
            const btnGroupsModal = document.querySelector('#btnGroupsModal');
            if (btnGroupsModal) {
                btnGroupsModal.style.display = 'inherit';
            }
        }

    }).fail(function (response) {
        window.console.error(response);
    });

    //This Ajax call look for the available course roles and add them to the roles select tag
    const roles_promise = Ajax.call([{
        methodname: 'local_enrollusersingroups_get_roles_for_courses',
        args: {
            courseid,
        }
    },]);
    roles_promise[0].done(function (response) {

        const { roles } = response
        const parsedRoles = JSON.parse(roles)
        for (const key in parsedRoles) {
            if (Object.hasOwnProperty.call(parsedRoles, key)) {
                role_options.innerHTML += `<option value="${key}">${parsedRoles[key]}</option>`
            }
        }
    }).fail(function (response) {
        window.console.error(response);
    });

    //this event listener enrol the selected users to the course with the choosed role and group
    enrolButton.addEventListener('click', () => {
        if (!selectedUsers.length) {
            document.getElementById('selected-user-empty-error').style.display = 'block'
            return
        }
        const roleid = parseInt(role_options.value)
        const groupid = parseInt(groups_options.value)
        const courseId = parseInt(courseid)
        const userids = selectedUsers.join(',')
        const enrol_promise = Ajax.call([{
            methodname: 'local_enrollusersingroups_enroll_users',
            args: {
                courseid: courseId,
                roleid,
                userids,
                groupid
            }
        },]);
        enrol_promise[0].done(function (response) {
            const { success } = response
            if (success) cancelButton.click()
            location.reload();
        }).fail(function (response) {
            window.console.error(response);
        });
    })
    const observer = new MutationObserver(function (mutations) {
        mutations.forEach(function (mutationRecord) {
            if (!mutationRecord.target.classList.contains('show')) {
                const selectedUsersTags = document.querySelectorAll('.user-badge')
                for (const node of selectedUsersTags) { node.remove() }
                document.getElementById('notselected').style.display = "block";
                selectedUsers = [], data = []
                document.querySelectorAll("li.itemuser").forEach(el => { el.remove() })
                inputDownArrow.click()
                input.value = ""
            }
        });
    });
    observer.observe(groupsModal, { attributes: true, attributeFilter: ['class'] });
} 