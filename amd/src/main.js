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
    console.log("We are in the participants page");
    groupModal();
};

const groupModal = async () => {
    const title_modal = await Str.get_string('pluginname', 'local_enrollusersingroups');
    const addUserBtn = await Str.get_string('btn_add_user', 'local_enrollusersingroups');
    const cancelBtn = await Str.get_string('cancel', 'local_enrollusersingroups');
    const groupOptions = []

    const new_div_content = document.createElement('div');
    let htmlLp = `<button class="btn btn-primary my-1 ml-2" data-toggle="modal" data-target="#groupsModal">grupos</button>`;
    new_div_content.innerHTML = htmlLp;
    document.querySelector('div[data-table-uniqueid]').appendChild(new_div_content);
    const new_modal_content = document.createElement('div');

    let htmModal = `<div class="modal fade " id="groupsModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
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
                            <legend class="ftoggler">Opciones de matriculación</legend>
                            <div class="fcontainer clearfix">
                                <div id="fitem_id_groups_userlist" class="form-group row fitem">
                                    <div class="col-md-3 col-form-label d-flex pb-0 pr-md-0">
                                        <label class="d-inline word-break " for="">
                                            Seleccionar usuarios
                                        </label>
                                        <div class="ml-1 ml-md-auto d-flex align-items-center align-self-start"></div>
                                    </div>

                                    <div class="col-md-9 form-inline align-items-start felement" data-fieldtype="autocomplete">
                                        <input type="hidden" name="userlist" value="_qf__force_multiselect_submission">
                                        <select class="custom-select" id="" multiple=""aria-hidden="true" data-aria-hidden-tab-index="" tabindex="-1"           style="visibility: hidden; display: none;">
                                        </select>
                                        <div class="form-control-feedback invalid-feedback" id="id_error_userlist2"></div>
                                        <span class="sr-only" id="">Ítems seleccioandos:</span>
                                        
                                        <div class="form-autocomplete-selection w-100 form-autocomplete-multiple" id="results" aria-labelledby="" role="listbox" aria-atomic="true" tabindex="0" aria-multiselectable="true">
                                            <span class="mb-3 mr-1" id="notselected">No hay selección</span>
                                        </div>
                                        
                                        <div class="d-md-inline-block mr-md-2 position-relative">
                                            <input type="text" id="dataUsers" class="form-control" list="" placeholder="Buscar" role="combobox" aria-expanded="false" autocomplete="off" autocorrect="off" autocapitalize="off" aria-autocomplete="list" aria-owns="" data-multiple="multiple" data-fieldtype="autocomplete" style="min-width: 6ch;">
                                            <span class="form-autocomplete-downarrow position-absolute p-1" id="">▼</span>
                                        </div>
                                        <ul class="form-autocomplete-suggestions" id="user-list" aria-hidden="true" tabindex="-1" style="display: none;"></ul>
                                    </div>
                                </div>
                            
                                <div id="fitem_id_roletoassign" class="form-group row fitem ">
                                    <div class="col-md-3 col-form-label d-flex pb-0 pr-md-0">
                                        <label class="d-inline word-break " for="id_roletoassign">
                                            Asignar rol
                                        </label>
                        
                                        <div class="ml-1 ml-md-auto d-flex align-items-center align-self-start"></div>
                                    </div>
                                    <div class="col-md-9 form-inline align-items-start felement" data-fieldtype="select">
                                        <select class="custom-select" name="roletoassign" id="id_roletoassign">
                                            <option value="1">Gestor</option>
                                            <option value="3">Profesor</option>
                                            <option value="4">Profesor sin permiso de edición</option>
                                            <option value="5" selected="">Estudiante</option>
                                        </select>
                                        <div class="form-control-feedback invalid-feedback" id="id_error_roletoassign"></div>
                                    </div>
                                </div>

                                <div id="fitem_id_groupstoassign" class="form-group row fitem ">
                                    <div class="col-md-3 col-form-label d-flex pb-0 pr-md-0">
                                        <label class="d-inline word-break " for="id_groupstoassign">
                                            Asignar Grupo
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
                    <button type="button" class="btn btn-secondary" data-dismiss="modal">${cancelBtn}</button>
                </div>
            </div>
        </div>
    </div>`;
    new_modal_content.innerHTML = htmModal;
    document.querySelector('body').appendChild(new_modal_content);

    const input = document.querySelector('#dataUsers');
    const list = document.getElementById("user-list");
    let data = [];
    input.addEventListener('input', function (e) {
        const promise = Ajax.call([{
            methodname: 'core_enrol_get_potential_users',
            args: {
                courseid: 537,
                enrolid: 1598,
                page: 0,
                perpage: 110,
                search: input.value,
                searchanywhere: true,
            }
        },]);
        promise[0].done(function (response) {
            console.log(response)

            data = [];
            for (const element of response) {
                data.push({
                    id: element.id,
                    fullname: element.fullname,
                    email: element.email,
                    profileimageurlsmall: element.profileimageurlsmall
                })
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
            
            document.querySelectorAll("li.itemuser").forEach(el => {
                el.addEventListener("click", e => {
                    var id = el.id
                    var text = el.textContent
                    var img = el.getAttribute("data-icon");

                    const result = document.getElementById('results')
                    document.getElementById('notselected').style.display = "none";
                    result.innerHTML += `<span role="option" data-value="${id}" aria-selected="true" class="badge badge-info mb-3 mr-1" style="font-size: 100%" id="" data-active-selection="true">
                        <span class="removeitem" aria-hidden="true" >×</span>
                        <span>
                            <img height="12" src="${img}" alt="" role="presentation">
                            <span>${text}</span>
                        </span>
                    </span>`;
                    el.remove()
                });
            });
            
                const el_btn = document.querySelector('.removeitem')
                el_btn.addEventListener('click', e => {
                    e.preventDefault();
                    console.log('click')
                });
            
        }).fail(function (response) {
            window.console.error(response);
        });
    });

    input.addEventListener("blur", function (event) {
        //list.style.display = "none";
    }, true);

    const promise = Ajax.call([{
        methodname: 'core_group_get_course_groups',
        args: {
            courseid: 537,
        }
    },]);
    promise[0].done(function (response) {
        console.log(response)
        let options = document.getElementById('id_groupstoassign')
        options.innerHTML = '';
        response.forEach(element => {
            groupOptions.push({
                courseid: element.courseid,
                id: element.id,
                idnumber: element.idnumber,
                name: element.name
            })
            options.innerHTML += `<option>${element.name}</option>`;
        });
        
    }).fail(function (response) {
        window.console.error(response);
    });
} 