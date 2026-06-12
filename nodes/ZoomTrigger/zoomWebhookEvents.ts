import type { INodePropertyOptions } from 'n8n-workflow';

function eventOption(value: string): INodePropertyOptions {
	const name = value
		.split('.')
		.flatMap((segment) => segment.split('_'))
		.filter(Boolean)
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(' ');
	return { name, value, description: `Zoom event: ${value}` };
}

// Calendar (11 events)
// - calendar.acl_create
// - calendar.acl_delete
// - calendar.acl_update
// - calendar.calendarlist_create
// - calendar.calendarlist_delete
// - calendar.calendarlist_update
// - calendar.event_create
// - calendar.event_delete
// - calendar.event_update
// - calendar.setting_create
// - calendar.setting_update

// Canvas (4 events)
// - docs.data_table_row_created
// - docs.data_table_row_updated
// - docs.data_table_user_mentioned
// - docs.file_created

// Chat (54 events)
// - chat_channel.created
// - chat_channel.deleted
// - chat_channel.member_invited
// - chat_channel.member_joined
// - chat_channel.member_left
// - chat_channel.member_removed
// - chat_channel.updated
// - chat_message.deleted
// - chat_message.replied
// - chat_message.sent
// - chat_message.updated
// - team_chat.bookmark_added
// - team_chat.bookmark_removed
// - team_chat.channel_app_added
// - team_chat.channel_app_removed
// - team_chat.channel_archived
// - team_chat.channel_invitation_accepted
// - team_chat.channel_invitation_approval_requested
// - team_chat.channel_invitation_approved
// - team_chat.channel_invitation_created
// - team_chat.channel_invitation_declined
// - team_chat.channel_invitation_rejected
// - team_chat.channel_invitation_removed
// - team_chat.channel_join_approval_requested
// - team_chat.channel_join_approved
// - team_chat.channel_join_declined
// - team_chat.channel_join_requested
// - team_chat.channel_message_deleted
// - team_chat.channel_message_posted
// - team_chat.channel_message_updated
// - team_chat.channel_pin_added
// - team_chat.channel_pin_removed
// - team_chat.channel_reaction_added
// - team_chat.channel_reaction_removed
// - team_chat.channel_unarchived
// - team_chat.dm_message_deleted
// - team_chat.dm_message_posted
// - team_chat.dm_message_updated
// - team_chat.dm_reaction_added
// - team_chat.dm_reaction_removed
// - team_chat.emoji_added
// - team_chat.emoji_removed
// - team_chat.file_changed
// - team_chat.file_deleted
// - team_chat.file_downloaded
// - team_chat.file_shared
// - team_chat.file_unshared
// - team_chat.file_uploaded
// - team_chat.shared_spaces_edited
// - team_chat.shared_spaces_member_invited
// - team_chat.shared_spaces_member_left
// - team_chat.shared_spaces_member_removed
// - team_chat.starred
// - team_chat.unstarred

// Chatbot (8 events)
// - bot_installed
// - bot_notification
// - interactive_message_actions
// - interactive_message_editable
// - interactive_message_fields_editable
// - interactive_message_select
// - team_chat.app_mention
// - team_chat.link_shared

// Cobrowse Sdk (4 events)
// - cobrowse.session_ended
// - cobrowse.session_started
// - cobrowse.session_user_joined
// - cobrowse.session_user_left

// Commerce (4 events)
// - commerce.account_status_changed
// - commerce.deal_registration_status_changed
// - commerce.order_status_changed
// - commerce.quote_status_changed

// Contact Center (124 events)
// - contact_center.asset_created
// - contact_center.asset_deleted
// - contact_center.asset_updated
// - contact_center.business_hours_created
// - contact_center.business_hours_deleted
// - contact_center.business_hours_updated
// - contact_center.call_control_answer_call_executed
// - contact_center.call_control_conference_warm_invite_executed
// - contact_center.call_control_end_call_executed
// - contact_center.call_control_hold_call_executed
// - contact_center.call_control_make_call_executed
// - contact_center.call_control_unhold_call_executed
// - contact_center.closure_created
// - contact_center.closure_deleted
// - contact_center.closure_updated
// - contact_center.consumer_messaging_opt_in
// - contact_center.consumer_messaging_opt_out
// - contact_center.cx_engagement_end_data_ready
// - contact_center.engagement_conference_canceled
// - contact_center.engagement_conference_participant_canceled
// - contact_center.engagement_conference_participant_invited
// - contact_center.engagement_conference_participant_joined
// - contact_center.engagement_conference_participant_left
// - contact_center.engagement_conference_participant_rejected
// - contact_center.engagement_conference_participant_timeout
// - contact_center.engagement_consumer_answered
// - contact_center.engagement_consumer_ended
// - contact_center.engagement_consumer_notified
// - contact_center.engagement_consumer_sent_file
// - contact_center.engagement_consumer_sent_message
// - contact_center.engagement_disposition_added
// - contact_center.engagement_email_transcript_completed
// - contact_center.engagement_ended
// - contact_center.engagement_follow_up_task_created
// - contact_center.engagement_follow_up_task_updated
// - contact_center.engagement_messaging_transcript_completed
// - contact_center.engagement_monitor_ended
// - contact_center.engagement_monitor_started
// - contact_center.engagement_note_added
// - contact_center.engagement_started
// - contact_center.engagement_survey_status
// - contact_center.engagement_takeover_started
// - contact_center.engagement_transfer_accepted
// - contact_center.engagement_transfer_canceled
// - contact_center.engagement_transfer_completed
// - contact_center.engagement_transfer_initiated
// - contact_center.engagement_transfer_queued
// - contact_center.engagement_transfer_rejected
// - contact_center.engagement_transfer_reserved
// - contact_center.engagement_transfer_timeout
// - contact_center.engagement_upgrade_completed
// - contact_center.engagement_upgrade_expired
// - contact_center.engagement_upgrade_initiated
// - contact_center.engagement_user_answered
// - contact_center.engagement_user_dtmf_sent
// - contact_center.engagement_user_ended
// - contact_center.engagement_user_hold
// - contact_center.engagement_user_muted
// - contact_center.engagement_user_sent_file
// - contact_center.engagement_user_sent_message
// - contact_center.engagement_user_unhold
// - contact_center.engagement_user_unmuted
// - contact_center.engagement_wrap_up_ended
// - contact_center.engagement_wrap_up_started
// - contact_center.inbox_message_assigned
// - contact_center.inbox_message_deleted
// - contact_center.inbox_message_downloaded
// - contact_center.inbox_message_opened
// - contact_center.inbox_message_received
// - contact_center.inbox_message_reopened
// - contact_center.inbox_message_resolved
// - contact_center.legacy_engagement_end_data_ready
// - contact_center.message_status
// - contact_center.outbound_campaign_dialer_status
// - contact_center.queue_agent_assigned
// - contact_center.queue_agent_unassigned
// - contact_center.queue_created
// - contact_center.queue_deleted
// - contact_center.queue_inbound_sla_updated
// - contact_center.queue_operating_hours_updated
// - contact_center.queue_scheduled_callback_created
// - contact_center.queue_supervisor_assigned
// - contact_center.queue_supervisor_unassigned
// - contact_center.recording_completed
// - contact_center.recording_deleted
// - contact_center.recording_paused
// - contact_center.recording_permanently_deleted
// - contact_center.recording_resumed
// - contact_center.recording_started
// - contact_center.recording_stopped
// - contact_center.recording_transcript_completed
// - contact_center.sms_status
// - contact_center.task_canceled
// - contact_center.task_completed
// - contact_center.task_created
// - contact_center.task_deleted
// - contact_center.task_entered_queue
// - contact_center.task_exited_queue
// - contact_center.task_reservation_accepted
// - contact_center.task_reservation_canceled
// - contact_center.task_reservation_completed
// - contact_center.task_reservation_created
// - contact_center.task_reservation_rejected
// - contact_center.task_reservation_timeout
// - contact_center.task_updated
// - contact_center.team_created
// - contact_center.team_deleted
// - contact_center.team_members_assigned
// - contact_center.team_members_unassigned
// - contact_center.team_moved
// - contact_center.team_updated
// - contact_center.user_created
// - contact_center.user_deleted
// - contact_center.user_login
// - contact_center.user_logout
// - contact_center.user_opt_in
// - contact_center.user_opt_out
// - contact_center.user_phone_numbers_assigned
// - contact_center.user_phone_numbers_unassigned
// - contact_center.user_skills_assigned
// - contact_center.user_skills_unassigned
// - contact_center.user_status_changed
// - contact_center.user_updated
// - contact_center.voicemail_transcript_completed

// Events (21 events)
// - zoom_events.event_cancelled
// - zoom_events.event_duplicated
// - zoom_events.event_published
// - zoom_events.event_updated
// - zoom_events.exhibitor_created
// - zoom_events.exhibitor_deleted
// - zoom_events.exhibitor_updated
// - zoom_events.session_created
// - zoom_events.session_deleted
// - zoom_events.session_ended
// - zoom_events.session_updated
// - zoom_events.speaker_created
// - zoom_events.speaker_deleted
// - zoom_events.speaker_updated
// - zoom_events.ticket_created
// - zoom_events.ticket_deleted
// - zoom_events.ticket_type_created
// - zoom_events.ticket_type_deleted
// - zoom_events.ticket_type_updated
// - zoom_events.ticket_updated
// - zoom_events.vod_registration_created

// Healthcare (1 events)
// - clinical_notes.note_created

// Iq (7 events)
// - revenue_accelerator.conversation_analysis_completed
// - revenue_accelerator.conversation_crm_associations_changed
// - revenue_accelerator.playlist_add_moment
// - revenue_accelerator.playlist_create
// - revenue_accelerator.playlist_delete
// - revenue_accelerator.playlist_remove_moment
// - revenue_accelerator.post_comment_completed

// Mail (1 events)
// - mail.history_event

// Marketplace (4 events)
// - app.authorization_request_approved
// - app.authorization_request_created
// - app.authorization_request_declined
// - app_deauthorized

// Meetings (105 events)
// - meeting.ai_companion_assets_deleted
// - meeting.ai_companion_started
// - meeting.ai_companion_stopped
// - meeting.aic_transcript_completed
// - meeting.alert
// - meeting.breakout_room_sharing_ended
// - meeting.breakout_room_sharing_started
// - meeting.chat_message_file_downloaded
// - meeting.chat_message_file_sent
// - meeting.chat_message_sent
// - meeting.converted_to_webinar
// - meeting.created
// - meeting.deleted
// - meeting.device_tested
// - meeting.ended
// - meeting.invitation_accepted
// - meeting.invitation_dispatched
// - meeting.invitation_rejected
// - meeting.invitation_timeout
// - meeting.live_streaming_started
// - meeting.live_streaming_stopped
// - meeting.participant_admitted
// - meeting.participant_bind
// - meeting.participant_feedback
// - meeting.participant_jbh_joined
// - meeting.participant_jbh_waiting
// - meeting.participant_jbh_waiting_left
// - meeting.participant_joined
// - meeting.participant_joined_breakout_room
// - meeting.participant_joined_waiting_room
// - meeting.participant_left
// - meeting.participant_left_breakout_room
// - meeting.participant_left_waiting_room
// - meeting.participant_phone_callout_accepted
// - meeting.participant_phone_callout_missed
// - meeting.participant_phone_callout_rejected
// - meeting.participant_phone_callout_ringing
// - meeting.participant_put_in_waiting_room
// - meeting.participant_role_changed
// - meeting.participant_room_system_callout_accepted
// - meeting.participant_room_system_callout_failed
// - meeting.participant_room_system_callout_missed
// - meeting.participant_room_system_callout_rejected
// - meeting.participant_room_system_callout_ringing
// - meeting.permanently_deleted
// - meeting.recovered
// - meeting.registration_approved
// - meeting.registration_cancelled
// - meeting.registration_created
// - meeting.registration_denied
// - meeting.risk_alert
// - meeting.sharing_ended
// - meeting.sharing_started
// - meeting.started
// - meeting.summary_completed
// - meeting.summary_deleted
// - meeting.summary_recovered
// - meeting.summary_shared
// - meeting.summary_trashed
// - meeting.summary_updated
// - meeting.updated
// - recording.archive_files_completed
// - recording.batch_deleted
// - recording.batch_recovered
// - recording.batch_trashed
// - recording.cloud_storage_usage_updated
// - recording.completed
// - recording.deleted
// - recording.paused
// - recording.recovered
// - recording.registration_approved
// - recording.registration_created
// - recording.registration_denied
// - recording.renamed
// - recording.resumed
// - recording.started
// - recording.stopped
// - recording.transcript_completed
// - recording.trashed
// - user.tsp_created
// - user.tsp_deleted
// - user.tsp_updated
// - webinar.alert
// - webinar.chat_message_file_downloaded
// - webinar.chat_message_file_sent
// - webinar.chat_message_sent
// - webinar.converted_to_meeting
// - webinar.created
// - webinar.deleted
// - webinar.ended
// - webinar.participant_bind
// - webinar.participant_feedback
// - webinar.participant_joined
// - webinar.participant_left
// - webinar.participant_role_changed
// - webinar.permanently_deleted
// - webinar.recovered
// - webinar.registration_approved
// - webinar.registration_cancelled
// - webinar.registration_created
// - webinar.registration_denied
// - webinar.sharing_ended
// - webinar.sharing_started
// - webinar.started
// - webinar.updated

// Node (38 events)
// - node.mc_stat
// - node.mc_stat_alert
// - node.mc_zone_stat_alert
// - node.nfs_alert
// - node.rc_stat
// - node.rc_stat_alert
// - node.server_bandwidth_alert
// - node.server_confirmed
// - node.server_cpu_alert
// - node.server_deleted
// - node.server_disk_alert
// - node.server_memory_alert
// - node.server_offline
// - node.server_online
// - node.server_rebooted
// - node.server_registered
// - node.server_shutdown
// - node.server_stat
// - node.server_update_available
// - node.server_update_failed
// - node.server_update_started
// - node.server_update_success
// - node.service_abnormal_status
// - node.service_cpu_alert
// - node.service_deleted
// - node.service_memory_alert
// - node.service_started
// - node.service_stat
// - node.service_stopped
// - node.service_update_available
// - node.service_update_failed
// - node.service_update_started
// - node.service_update_success
// - node.zhm_stat
// - node.zhm_stat_alert
// - node.zhm_zone_stat_alert
// - node.zone_added
// - node.zone_deleted

// Number Management (2 events)
// - number_management.peering_number_cnam_updated
// - number_management.peering_number_emergency_address_updated

// Phone (70 events)
// - phone.account_settings_updated
// - phone.ai_call_summary_changed
// - phone.blind_transfer_initiated
// - phone.call_element_deleted
// - phone.call_history_deleted
// - phone.call_log_deleted
// - phone.call_log_permanently_deleted
// - phone.callee_answered
// - phone.callee_call_element_completed
// - phone.callee_call_history_completed
// - phone.callee_call_log_completed
// - phone.callee_ended
// - phone.callee_hold
// - phone.callee_meeting_inviting
// - phone.callee_missed
// - phone.callee_mute
// - phone.callee_parked
// - phone.callee_rejected
// - phone.callee_ringing
// - phone.callee_unhold
// - phone.callee_unmute
// - phone.caller_call_element_completed
// - phone.caller_call_history_completed
// - phone.caller_call_log_completed
// - phone.caller_connected
// - phone.caller_ended
// - phone.caller_hold
// - phone.caller_meeting_inviting
// - phone.caller_mute
// - phone.caller_ringing
// - phone.caller_unhold
// - phone.caller_unmute
// - phone.conference_started
// - phone.device_registration
// - phone.emergency_alert
// - phone.fax_log_deleted
// - phone.fax_log_permanently_deleted
// - phone.fax_received
// - phone.fax_sent
// - phone.generic_device_provision
// - phone.group_settings_updated
// - phone.peering_number_cnam_updated
// - phone.peering_number_emergency_address_updated
// - phone.recording_completed
// - phone.recording_completed_for_access_member
// - phone.recording_deleted
// - phone.recording_failed
// - phone.recording_paused
// - phone.recording_permanently_deleted
// - phone.recording_resumed
// - phone.recording_started
// - phone.recording_stopped
// - phone.recording_transcript_completed
// - phone.sms_campaign_number_opt_in
// - phone.sms_campaign_number_opt_out
// - phone.sms_etiquette_block
// - phone.sms_etiquette_warn
// - phone.sms_received
// - phone.sms_sent
// - phone.sms_sent_failed
// - phone.transfer_call_to_voicemail_initiated
// - phone.transfer_recipient_updated
// - phone.voicemail_deleted
// - phone.voicemail_permanently_deleted
// - phone.voicemail_received
// - phone.voicemail_received_for_access_member
// - phone.voicemail_transcript_completed
// - phone.warm_transfer_cancelled
// - phone.warm_transfer_completed
// - phone.warm_transfer_initiated

// Qss (14 events)
// - meeting.participant_data
// - meeting.participant_data_summary
// - meeting.participant_qos
// - meeting.participant_qos_summary
// - phone.call_qos
// - phone.call_qos_summary
// - session.user_data
// - session.user_data_summary
// - session.user_qos
// - session.user_qos_summary
// - webinar.participant_data
// - webinar.participant_data_summary
// - webinar.participant_qos
// - webinar.participant_qos_summary

// Quality Management (2 events)
// - quality_management.evaluation_completed
// - quality_management.interaction_analysis_completed

// Rooms (32 events)
// - visitor_management.checked_in
// - visitor_management.checked_out
// - visitor_management.invitation_created
// - visitor_management.invitation_deleted
// - visitor_management.invitation_updated
// - workspace.created
// - workspace.deleted
// - workspace.pre_check_in_questionnaire_response_created
// - workspace.reservation_checked_in
// - workspace.reservation_checked_out
// - workspace.reservation_created
// - workspace.reservation_deleted
// - workspace.reservation_questionnaire_response_created
// - workspace.reservation_questionnaire_response_updated
// - workspace.reservation_update
// - workspace.updated
// - workspace.user_assigned
// - workspace.user_unassigned
// - zoomroom.alert
// - zoomroom.checked_in
// - zoomroom.checked_out
// - zoomroom.created
// - zoomroom.delayed_alert
// - zoomroom.deleted
// - zoomroom.digital_signage_app_ended
// - zoomroom.digital_signage_app_started
// - zoomroom.location_created
// - zoomroom.location_deleted
// - zoomroom.location_updated
// - zoomroom.sensor_data
// - zoomroom.thirdparty_meeting_attempted
// - zoomroom.updated

// Rtms (14 events)
// - contact_center.voice_rtms_interrupted
// - contact_center.voice_rtms_started
// - contact_center.voice_rtms_stopped
// - meeting.rtms_interrupted
// - meeting.rtms_started
// - meeting.rtms_stopped
// - rtms.concurrency_limited
// - rtms.concurrency_near_limit
// - session.rtms_interrupted
// - session.rtms_started
// - session.rtms_stopped
// - webinar.rtms_interrupted
// - webinar.rtms_started
// - webinar.rtms_stopped

// Scheduler (2 events)
// - scheduler.scheduled_event_canceled
// - scheduler.scheduled_event_created

// Users (21 events)
// - group.admin_added
// - group.admin_deleted
// - group.created
// - group.deleted
// - group.lock_settings_updated
// - group.member_added
// - group.member_deleted
// - group.settings_updated
// - group.updated
// - user.activated
// - user.created
// - user.deactivated
// - user.deleted
// - user.disassociated
// - user.invitation_accepted
// - user.personal_notes_updated
// - user.presence_status_updated
// - user.settings_updated
// - user.signed_in
// - user.signed_out
// - user.updated

// Video Management (5 events)
// - video_management.channel_published
// - video_management.channel_unpublished
// - video_management.channel_video_added
// - video_management.channel_video_removed
// - video_management.video_quiz_completed

// Video Sdk (36 events)
// - session.ai_interpreter_usage_summary
// - session.alert
// - session.ended
// - session.live_streaming_started
// - session.live_streaming_stopped
// - session.recording_completed
// - session.recording_deleted
// - session.recording_paused
// - session.recording_recovered
// - session.recording_resumed
// - session.recording_started
// - session.recording_stopped
// - session.recording_summary_completed
// - session.recording_transcript_completed
// - session.recording_transcript_failed
// - session.recording_trashed
// - session.sharing_ended
// - session.sharing_started
// - session.started
// - session.stream_ingestion_connected
// - session.stream_ingestion_disconnected
// - session.stream_ingestion_started
// - session.stream_ingestion_stopped
// - session.stream_ingestion_unbind
// - session.user_joined
// - session.user_left
// - session.user_phone_callout_accepted
// - session.user_phone_callout_canceled
// - session.user_phone_callout_missed
// - session.user_phone_callout_rejected
// - session.user_phone_callout_ringing
// - session.user_room_system_callout_accepted
// - session.user_room_system_callout_failed
// - session.user_room_system_callout_missed
// - session.user_room_system_callout_rejected
// - session.user_room_system_callout_ringing

// Whiteboard (8 events)
// - whiteboard.archive_available
// - whiteboard.created
// - whiteboard.deleted
// - whiteboard.file_added
// - whiteboard.opened
// - whiteboard.share_settings_updated
// - whiteboard.shared
// - whiteboard.sharing_updated

const ZOOM_WEBHOOK_EVENT_VALUES = [
	'app.authorization_request_approved',
	'app.authorization_request_created',
	'app.authorization_request_declined',
	'app_deauthorized',
	'bot_installed',
	'bot_notification',
	'calendar.acl_create',
	'calendar.acl_delete',
	'calendar.acl_update',
	'calendar.calendarlist_create',
	'calendar.calendarlist_delete',
	'calendar.calendarlist_update',
	'calendar.event_create',
	'calendar.event_delete',
	'calendar.event_update',
	'calendar.setting_create',
	'calendar.setting_update',
	'chat_channel.created',
	'chat_channel.deleted',
	'chat_channel.member_invited',
	'chat_channel.member_joined',
	'chat_channel.member_left',
	'chat_channel.member_removed',
	'chat_channel.updated',
	'chat_message.deleted',
	'chat_message.replied',
	'chat_message.sent',
	'chat_message.updated',
	'clinical_notes.note_created',
	'cobrowse.session_ended',
	'cobrowse.session_started',
	'cobrowse.session_user_joined',
	'cobrowse.session_user_left',
	'commerce.account_status_changed',
	'commerce.deal_registration_status_changed',
	'commerce.order_status_changed',
	'commerce.quote_status_changed',
	'contact_center.asset_created',
	'contact_center.asset_deleted',
	'contact_center.asset_updated',
	'contact_center.business_hours_created',
	'contact_center.business_hours_deleted',
	'contact_center.business_hours_updated',
	'contact_center.call_control_answer_call_executed',
	'contact_center.call_control_conference_warm_invite_executed',
	'contact_center.call_control_end_call_executed',
	'contact_center.call_control_hold_call_executed',
	'contact_center.call_control_make_call_executed',
	'contact_center.call_control_unhold_call_executed',
	'contact_center.closure_created',
	'contact_center.closure_deleted',
	'contact_center.closure_updated',
	'contact_center.consumer_messaging_opt_in',
	'contact_center.consumer_messaging_opt_out',
	'contact_center.cx_engagement_end_data_ready',
	'contact_center.engagement_conference_canceled',
	'contact_center.engagement_conference_participant_canceled',
	'contact_center.engagement_conference_participant_invited',
	'contact_center.engagement_conference_participant_joined',
	'contact_center.engagement_conference_participant_left',
	'contact_center.engagement_conference_participant_rejected',
	'contact_center.engagement_conference_participant_timeout',
	'contact_center.engagement_consumer_answered',
	'contact_center.engagement_consumer_ended',
	'contact_center.engagement_consumer_notified',
	'contact_center.engagement_consumer_sent_file',
	'contact_center.engagement_consumer_sent_message',
	'contact_center.engagement_disposition_added',
	'contact_center.engagement_email_transcript_completed',
	'contact_center.engagement_ended',
	'contact_center.engagement_follow_up_task_created',
	'contact_center.engagement_follow_up_task_updated',
	'contact_center.engagement_messaging_transcript_completed',
	'contact_center.engagement_monitor_ended',
	'contact_center.engagement_monitor_started',
	'contact_center.engagement_note_added',
	'contact_center.engagement_started',
	'contact_center.engagement_survey_status',
	'contact_center.engagement_takeover_started',
	'contact_center.engagement_transfer_accepted',
	'contact_center.engagement_transfer_canceled',
	'contact_center.engagement_transfer_completed',
	'contact_center.engagement_transfer_initiated',
	'contact_center.engagement_transfer_queued',
	'contact_center.engagement_transfer_rejected',
	'contact_center.engagement_transfer_reserved',
	'contact_center.engagement_transfer_timeout',
	'contact_center.engagement_upgrade_completed',
	'contact_center.engagement_upgrade_expired',
	'contact_center.engagement_upgrade_initiated',
	'contact_center.engagement_user_answered',
	'contact_center.engagement_user_dtmf_sent',
	'contact_center.engagement_user_ended',
	'contact_center.engagement_user_hold',
	'contact_center.engagement_user_muted',
	'contact_center.engagement_user_sent_file',
	'contact_center.engagement_user_sent_message',
	'contact_center.engagement_user_unhold',
	'contact_center.engagement_user_unmuted',
	'contact_center.engagement_wrap_up_ended',
	'contact_center.engagement_wrap_up_started',
	'contact_center.inbox_message_assigned',
	'contact_center.inbox_message_deleted',
	'contact_center.inbox_message_downloaded',
	'contact_center.inbox_message_opened',
	'contact_center.inbox_message_received',
	'contact_center.inbox_message_reopened',
	'contact_center.inbox_message_resolved',
	'contact_center.legacy_engagement_end_data_ready',
	'contact_center.message_status',
	'contact_center.outbound_campaign_dialer_status',
	'contact_center.queue_agent_assigned',
	'contact_center.queue_agent_unassigned',
	'contact_center.queue_created',
	'contact_center.queue_deleted',
	'contact_center.queue_inbound_sla_updated',
	'contact_center.queue_operating_hours_updated',
	'contact_center.queue_scheduled_callback_created',
	'contact_center.queue_supervisor_assigned',
	'contact_center.queue_supervisor_unassigned',
	'contact_center.recording_completed',
	'contact_center.recording_deleted',
	'contact_center.recording_paused',
	'contact_center.recording_permanently_deleted',
	'contact_center.recording_resumed',
	'contact_center.recording_started',
	'contact_center.recording_stopped',
	'contact_center.recording_transcript_completed',
	'contact_center.sms_status',
	'contact_center.task_canceled',
	'contact_center.task_completed',
	'contact_center.task_created',
	'contact_center.task_deleted',
	'contact_center.task_entered_queue',
	'contact_center.task_exited_queue',
	'contact_center.task_reservation_accepted',
	'contact_center.task_reservation_canceled',
	'contact_center.task_reservation_completed',
	'contact_center.task_reservation_created',
	'contact_center.task_reservation_rejected',
	'contact_center.task_reservation_timeout',
	'contact_center.task_updated',
	'contact_center.team_created',
	'contact_center.team_deleted',
	'contact_center.team_members_assigned',
	'contact_center.team_members_unassigned',
	'contact_center.team_moved',
	'contact_center.team_updated',
	'contact_center.user_created',
	'contact_center.user_deleted',
	'contact_center.user_login',
	'contact_center.user_logout',
	'contact_center.user_opt_in',
	'contact_center.user_opt_out',
	'contact_center.user_phone_numbers_assigned',
	'contact_center.user_phone_numbers_unassigned',
	'contact_center.user_skills_assigned',
	'contact_center.user_skills_unassigned',
	'contact_center.user_status_changed',
	'contact_center.user_updated',
	'contact_center.voice_rtms_interrupted',
	'contact_center.voice_rtms_started',
	'contact_center.voice_rtms_stopped',
	'contact_center.voicemail_transcript_completed',
	'docs.data_table_row_created',
	'docs.data_table_row_updated',
	'docs.data_table_user_mentioned',
	'docs.file_created',
	'group.admin_added',
	'group.admin_deleted',
	'group.created',
	'group.deleted',
	'group.lock_settings_updated',
	'group.member_added',
	'group.member_deleted',
	'group.settings_updated',
	'group.updated',
	'interactive_message_actions',
	'interactive_message_editable',
	'interactive_message_fields_editable',
	'interactive_message_select',
	'mail.history_event',
	'meeting.ai_companion_assets_deleted',
	'meeting.ai_companion_started',
	'meeting.ai_companion_stopped',
	'meeting.aic_transcript_completed',
	'meeting.alert',
	'meeting.breakout_room_sharing_ended',
	'meeting.breakout_room_sharing_started',
	'meeting.chat_message_file_downloaded',
	'meeting.chat_message_file_sent',
	'meeting.chat_message_sent',
	'meeting.converted_to_webinar',
	'meeting.created',
	'meeting.deleted',
	'meeting.device_tested',
	'meeting.ended',
	'meeting.invitation_accepted',
	'meeting.invitation_dispatched',
	'meeting.invitation_rejected',
	'meeting.invitation_timeout',
	'meeting.live_streaming_started',
	'meeting.live_streaming_stopped',
	'meeting.participant_admitted',
	'meeting.participant_bind',
	'meeting.participant_data',
	'meeting.participant_data_summary',
	'meeting.participant_feedback',
	'meeting.participant_jbh_joined',
	'meeting.participant_jbh_waiting',
	'meeting.participant_jbh_waiting_left',
	'meeting.participant_joined',
	'meeting.participant_joined_breakout_room',
	'meeting.participant_joined_waiting_room',
	'meeting.participant_left',
	'meeting.participant_left_breakout_room',
	'meeting.participant_left_waiting_room',
	'meeting.participant_phone_callout_accepted',
	'meeting.participant_phone_callout_missed',
	'meeting.participant_phone_callout_rejected',
	'meeting.participant_phone_callout_ringing',
	'meeting.participant_put_in_waiting_room',
	'meeting.participant_qos',
	'meeting.participant_qos_summary',
	'meeting.participant_role_changed',
	'meeting.participant_room_system_callout_accepted',
	'meeting.participant_room_system_callout_failed',
	'meeting.participant_room_system_callout_missed',
	'meeting.participant_room_system_callout_rejected',
	'meeting.participant_room_system_callout_ringing',
	'meeting.permanently_deleted',
	'meeting.recovered',
	'meeting.registration_approved',
	'meeting.registration_cancelled',
	'meeting.registration_created',
	'meeting.registration_denied',
	'meeting.risk_alert',
	'meeting.rtms_interrupted',
	'meeting.rtms_started',
	'meeting.rtms_stopped',
	'meeting.sharing_ended',
	'meeting.sharing_started',
	'meeting.started',
	'meeting.summary_completed',
	'meeting.summary_deleted',
	'meeting.summary_recovered',
	'meeting.summary_shared',
	'meeting.summary_trashed',
	'meeting.summary_updated',
	'meeting.updated',
	'node.mc_stat',
	'node.mc_stat_alert',
	'node.mc_zone_stat_alert',
	'node.nfs_alert',
	'node.rc_stat',
	'node.rc_stat_alert',
	'node.server_bandwidth_alert',
	'node.server_confirmed',
	'node.server_cpu_alert',
	'node.server_deleted',
	'node.server_disk_alert',
	'node.server_memory_alert',
	'node.server_offline',
	'node.server_online',
	'node.server_rebooted',
	'node.server_registered',
	'node.server_shutdown',
	'node.server_stat',
	'node.server_update_available',
	'node.server_update_failed',
	'node.server_update_started',
	'node.server_update_success',
	'node.service_abnormal_status',
	'node.service_cpu_alert',
	'node.service_deleted',
	'node.service_memory_alert',
	'node.service_started',
	'node.service_stat',
	'node.service_stopped',
	'node.service_update_available',
	'node.service_update_failed',
	'node.service_update_started',
	'node.service_update_success',
	'node.zhm_stat',
	'node.zhm_stat_alert',
	'node.zhm_zone_stat_alert',
	'node.zone_added',
	'node.zone_deleted',
	'number_management.peering_number_cnam_updated',
	'number_management.peering_number_emergency_address_updated',
	'phone.account_settings_updated',
	'phone.ai_call_summary_changed',
	'phone.blind_transfer_initiated',
	'phone.call_element_deleted',
	'phone.call_history_deleted',
	'phone.call_log_deleted',
	'phone.call_log_permanently_deleted',
	'phone.call_qos',
	'phone.call_qos_summary',
	'phone.callee_answered',
	'phone.callee_call_element_completed',
	'phone.callee_call_history_completed',
	'phone.callee_call_log_completed',
	'phone.callee_ended',
	'phone.callee_hold',
	'phone.callee_meeting_inviting',
	'phone.callee_missed',
	'phone.callee_mute',
	'phone.callee_parked',
	'phone.callee_rejected',
	'phone.callee_ringing',
	'phone.callee_unhold',
	'phone.callee_unmute',
	'phone.caller_call_element_completed',
	'phone.caller_call_history_completed',
	'phone.caller_call_log_completed',
	'phone.caller_connected',
	'phone.caller_ended',
	'phone.caller_hold',
	'phone.caller_meeting_inviting',
	'phone.caller_mute',
	'phone.caller_ringing',
	'phone.caller_unhold',
	'phone.caller_unmute',
	'phone.conference_started',
	'phone.device_registration',
	'phone.emergency_alert',
	'phone.fax_log_deleted',
	'phone.fax_log_permanently_deleted',
	'phone.fax_received',
	'phone.fax_sent',
	'phone.generic_device_provision',
	'phone.group_settings_updated',
	'phone.peering_number_cnam_updated',
	'phone.peering_number_emergency_address_updated',
	'phone.recording_completed',
	'phone.recording_completed_for_access_member',
	'phone.recording_deleted',
	'phone.recording_failed',
	'phone.recording_paused',
	'phone.recording_permanently_deleted',
	'phone.recording_resumed',
	'phone.recording_started',
	'phone.recording_stopped',
	'phone.recording_transcript_completed',
	'phone.sms_campaign_number_opt_in',
	'phone.sms_campaign_number_opt_out',
	'phone.sms_etiquette_block',
	'phone.sms_etiquette_warn',
	'phone.sms_received',
	'phone.sms_sent',
	'phone.sms_sent_failed',
	'phone.transfer_call_to_voicemail_initiated',
	'phone.transfer_recipient_updated',
	'phone.voicemail_deleted',
	'phone.voicemail_permanently_deleted',
	'phone.voicemail_received',
	'phone.voicemail_received_for_access_member',
	'phone.voicemail_transcript_completed',
	'phone.warm_transfer_cancelled',
	'phone.warm_transfer_completed',
	'phone.warm_transfer_initiated',
	'quality_management.evaluation_completed',
	'quality_management.interaction_analysis_completed',
	'recording.archive_files_completed',
	'recording.batch_deleted',
	'recording.batch_recovered',
	'recording.batch_trashed',
	'recording.cloud_storage_usage_updated',
	'recording.completed',
	'recording.deleted',
	'recording.paused',
	'recording.recovered',
	'recording.registration_approved',
	'recording.registration_created',
	'recording.registration_denied',
	'recording.renamed',
	'recording.resumed',
	'recording.started',
	'recording.stopped',
	'recording.transcript_completed',
	'recording.trashed',
	'revenue_accelerator.conversation_analysis_completed',
	'revenue_accelerator.conversation_crm_associations_changed',
	'revenue_accelerator.playlist_add_moment',
	'revenue_accelerator.playlist_create',
	'revenue_accelerator.playlist_delete',
	'revenue_accelerator.playlist_remove_moment',
	'revenue_accelerator.post_comment_completed',
	'rtms.concurrency_limited',
	'rtms.concurrency_near_limit',
	'scheduler.scheduled_event_canceled',
	'scheduler.scheduled_event_created',
	'session.ai_interpreter_usage_summary',
	'session.alert',
	'session.ended',
	'session.live_streaming_started',
	'session.live_streaming_stopped',
	'session.recording_completed',
	'session.recording_deleted',
	'session.recording_paused',
	'session.recording_recovered',
	'session.recording_resumed',
	'session.recording_started',
	'session.recording_stopped',
	'session.recording_summary_completed',
	'session.recording_transcript_completed',
	'session.recording_transcript_failed',
	'session.recording_trashed',
	'session.rtms_interrupted',
	'session.rtms_started',
	'session.rtms_stopped',
	'session.sharing_ended',
	'session.sharing_started',
	'session.started',
	'session.stream_ingestion_connected',
	'session.stream_ingestion_disconnected',
	'session.stream_ingestion_started',
	'session.stream_ingestion_stopped',
	'session.stream_ingestion_unbind',
	'session.user_data',
	'session.user_data_summary',
	'session.user_joined',
	'session.user_left',
	'session.user_phone_callout_accepted',
	'session.user_phone_callout_canceled',
	'session.user_phone_callout_missed',
	'session.user_phone_callout_rejected',
	'session.user_phone_callout_ringing',
	'session.user_qos',
	'session.user_qos_summary',
	'session.user_room_system_callout_accepted',
	'session.user_room_system_callout_failed',
	'session.user_room_system_callout_missed',
	'session.user_room_system_callout_rejected',
	'session.user_room_system_callout_ringing',
	'team_chat.app_mention',
	'team_chat.bookmark_added',
	'team_chat.bookmark_removed',
	'team_chat.channel_app_added',
	'team_chat.channel_app_removed',
	'team_chat.channel_archived',
	'team_chat.channel_invitation_accepted',
	'team_chat.channel_invitation_approval_requested',
	'team_chat.channel_invitation_approved',
	'team_chat.channel_invitation_created',
	'team_chat.channel_invitation_declined',
	'team_chat.channel_invitation_rejected',
	'team_chat.channel_invitation_removed',
	'team_chat.channel_join_approval_requested',
	'team_chat.channel_join_approved',
	'team_chat.channel_join_declined',
	'team_chat.channel_join_requested',
	'team_chat.channel_message_deleted',
	'team_chat.channel_message_posted',
	'team_chat.channel_message_updated',
	'team_chat.channel_pin_added',
	'team_chat.channel_pin_removed',
	'team_chat.channel_reaction_added',
	'team_chat.channel_reaction_removed',
	'team_chat.channel_unarchived',
	'team_chat.dm_message_deleted',
	'team_chat.dm_message_posted',
	'team_chat.dm_message_updated',
	'team_chat.dm_reaction_added',
	'team_chat.dm_reaction_removed',
	'team_chat.emoji_added',
	'team_chat.emoji_removed',
	'team_chat.file_changed',
	'team_chat.file_deleted',
	'team_chat.file_downloaded',
	'team_chat.file_shared',
	'team_chat.file_unshared',
	'team_chat.file_uploaded',
	'team_chat.link_shared',
	'team_chat.shared_spaces_edited',
	'team_chat.shared_spaces_member_invited',
	'team_chat.shared_spaces_member_left',
	'team_chat.shared_spaces_member_removed',
	'team_chat.starred',
	'team_chat.unstarred',
	'user.activated',
	'user.created',
	'user.deactivated',
	'user.deleted',
	'user.disassociated',
	'user.invitation_accepted',
	'user.personal_notes_updated',
	'user.presence_status_updated',
	'user.settings_updated',
	'user.signed_in',
	'user.signed_out',
	'user.tsp_created',
	'user.tsp_deleted',
	'user.tsp_updated',
	'user.updated',
	'video_management.channel_published',
	'video_management.channel_unpublished',
	'video_management.channel_video_added',
	'video_management.channel_video_removed',
	'video_management.video_quiz_completed',
	'visitor_management.checked_in',
	'visitor_management.checked_out',
	'visitor_management.invitation_created',
	'visitor_management.invitation_deleted',
	'visitor_management.invitation_updated',
	'webinar.alert',
	'webinar.chat_message_file_downloaded',
	'webinar.chat_message_file_sent',
	'webinar.chat_message_sent',
	'webinar.converted_to_meeting',
	'webinar.created',
	'webinar.deleted',
	'webinar.ended',
	'webinar.participant_bind',
	'webinar.participant_data',
	'webinar.participant_data_summary',
	'webinar.participant_feedback',
	'webinar.participant_joined',
	'webinar.participant_left',
	'webinar.participant_qos',
	'webinar.participant_qos_summary',
	'webinar.participant_role_changed',
	'webinar.permanently_deleted',
	'webinar.recovered',
	'webinar.registration_approved',
	'webinar.registration_cancelled',
	'webinar.registration_created',
	'webinar.registration_denied',
	'webinar.rtms_interrupted',
	'webinar.rtms_started',
	'webinar.rtms_stopped',
	'webinar.sharing_ended',
	'webinar.sharing_started',
	'webinar.started',
	'webinar.updated',
	'whiteboard.archive_available',
	'whiteboard.created',
	'whiteboard.deleted',
	'whiteboard.file_added',
	'whiteboard.opened',
	'whiteboard.share_settings_updated',
	'whiteboard.shared',
	'whiteboard.sharing_updated',
	'workspace.created',
	'workspace.deleted',
	'workspace.pre_check_in_questionnaire_response_created',
	'workspace.reservation_checked_in',
	'workspace.reservation_checked_out',
	'workspace.reservation_created',
	'workspace.reservation_deleted',
	'workspace.reservation_questionnaire_response_created',
	'workspace.reservation_questionnaire_response_updated',
	'workspace.reservation_update',
	'workspace.updated',
	'workspace.user_assigned',
	'workspace.user_unassigned',
	'zoom_events.event_cancelled',
	'zoom_events.event_duplicated',
	'zoom_events.event_published',
	'zoom_events.event_updated',
	'zoom_events.exhibitor_created',
	'zoom_events.exhibitor_deleted',
	'zoom_events.exhibitor_updated',
	'zoom_events.session_created',
	'zoom_events.session_deleted',
	'zoom_events.session_ended',
	'zoom_events.session_updated',
	'zoom_events.speaker_created',
	'zoom_events.speaker_deleted',
	'zoom_events.speaker_updated',
	'zoom_events.ticket_created',
	'zoom_events.ticket_deleted',
	'zoom_events.ticket_type_created',
	'zoom_events.ticket_type_deleted',
	'zoom_events.ticket_type_updated',
	'zoom_events.ticket_updated',
	'zoom_events.vod_registration_created',
	'zoomroom.alert',
	'zoomroom.checked_in',
	'zoomroom.checked_out',
	'zoomroom.created',
	'zoomroom.delayed_alert',
	'zoomroom.deleted',
	'zoomroom.digital_signage_app_ended',
	'zoomroom.digital_signage_app_started',
	'zoomroom.location_created',
	'zoomroom.location_deleted',
	'zoomroom.location_updated',
	'zoomroom.sensor_data',
	'zoomroom.thirdparty_meeting_attempted',
	'zoomroom.updated',
] as const;

export const zoomWebhookEventOptions: INodePropertyOptions[] = [
	{
		name: '* (All Allowlisted Events)',
		value: '*',
		description:
			'Receive all events that Unihook forwards (subject to the ZOOM_ALLOWED_EVENTS platform allowlist)',
	},
	...ZOOM_WEBHOOK_EVENT_VALUES.map(eventOption),
];
