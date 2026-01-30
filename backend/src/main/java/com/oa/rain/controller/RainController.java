package com.oa.rain.controller;

import com.oa.rain.dto.ApiResponse;
import com.oa.rain.dto.RainDataDTO;
import com.oa.rain.entity.CollaborationEvent;
import com.oa.rain.service.RainService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rain")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class RainController {
    private final RainService rainService;

    @GetMapping("/events")
    public ApiResponse<List<RainDataDTO>> getAllEvents() {
        return ApiResponse.success(rainService.getAllEvents());
    }

    @GetMapping("/events/recent/{hours}")
    public ApiResponse<List<RainDataDTO>> getRecentEvents(@PathVariable int hours) {
        return ApiResponse.success(rainService.getRecentEvents(hours));
    }

    @GetMapping("/events/type/{type}")
    public ApiResponse<List<RainDataDTO>> getEventsByType(@PathVariable String type) {
        return ApiResponse.success(rainService.getEventsByType(type));
    }

    @PostMapping("/events/generate-mock")
    public ApiResponse<String> generateMockEvents() {
        rainService.generateMockEvents();
        return ApiResponse.success("Mock events generated successfully");
    }

    @PostMapping("/events")
    public ApiResponse<String> addEvent(@RequestBody CollaborationEvent event) {
        rainService.addEvent(event);
        return ApiResponse.success("Event added successfully");
    }
}
