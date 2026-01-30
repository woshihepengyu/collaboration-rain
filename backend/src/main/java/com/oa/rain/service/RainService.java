package com.oa.rain.service;

import com.oa.rain.dto.RainDataDTO;
import com.oa.rain.entity.CollaborationEvent;
import com.oa.rain.repository.CollaborationEventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RainService {
    private final CollaborationEventRepository eventRepository;

    public List<RainDataDTO> getAllEvents() {
        return eventRepository.findAllOrderByTime().stream()
                .limit(100)
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<RainDataDTO> getRecentEvents(int hours) {
        LocalDateTime time = LocalDateTime.now().minusHours(hours);
        return eventRepository.findByEventTimeAfter(time).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<RainDataDTO> getEventsByType(String eventType) {
        return eventRepository.findByEventType(eventType).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public void generateMockEvents() {
        String[] departments = {"技术研发部", "产品部", "市场部", "人力资源", "财务部", "运营部"};
        String[] eventTypes = {"审批", "协作", "消息", "会议", "文档共享", "任务分配"};
        String[] descriptions = {
            "提交了审批申请",
            "发起协作邀请",
            "发送了消息",
            "创建了会议",
            "分享了文档",
            "分配了新任务"
        };

        Random random = new Random();
        List<CollaborationEvent> events = new ArrayList<>();

        for (int i = 0; i < 200; i++) {
            CollaborationEvent event = new CollaborationEvent();
            event.setFromEmployeeId((long) random.nextInt(30) + 1);
            event.setFromEmployeeName("员工" + (random.nextInt(30) + 1));
            event.setToEmployeeId((long) random.nextInt(30) + 1);
            event.setToEmployeeName("员工" + (random.nextInt(30) + 1));
            event.setFromDepartment(departments[random.nextInt(departments.length)]);
            event.setToDepartment(departments[random.nextInt(departments.length)]);
            event.setEventType(eventTypes[random.nextInt(eventTypes.length)]);
            event.setIntensity(50.0 + random.nextDouble() * 50);
            event.setDescription(descriptions[random.nextInt(descriptions.length)]);
            event.setEventTime(LocalDateTime.now().minusMinutes(random.nextInt(60)));

            events.add(event);
        }

        eventRepository.saveAll(events);
    }

    public void addEvent(CollaborationEvent event) {
        eventRepository.save(event);
    }

    private RainDataDTO convertToDTO(CollaborationEvent event) {
        RainDataDTO dto = new RainDataDTO();
        dto.setId(event.getId());
        dto.setFromEmployeeId(event.getFromEmployeeId());
        dto.setFromEmployeeName(event.getFromEmployeeName());
        dto.setToEmployeeId(event.getToEmployeeId());
        dto.setToEmployeeName(event.getToEmployeeName());
        dto.setFromDepartment(event.getFromDepartment());
        dto.setToDepartment(event.getToDepartment());
        dto.setEventType(event.getEventType());
        dto.setIntensity(event.getIntensity());
        dto.setDescription(event.getDescription());
        dto.setEventTime(event.getEventTime());
        return dto;
    }
}
